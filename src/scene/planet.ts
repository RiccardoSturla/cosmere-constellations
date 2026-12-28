import * as THREE from 'three';
import type { Moon, World } from '../atlas/types';
import { ink, shared } from './shared';

/** Direction of the light, the same for every world. */
const LIGHT = new THREE.Vector3(-0.62, 0.42, 0.66).normalize();

/** A square that always faces the camera. `size` is half of its side. */
const FACING = /* glsl */ `
  uniform vec3 centre;
  uniform float size;
  varying vec3 at;
  varying vec2 local;
  void main() {
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    local = position.xy;
    at = centre + (right * position.x + up * position.y) * size;
    gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
  }`;

/** GLSL: how much of a point is visible past the planet, found by following the ray through it. */
const VEILED = /* glsl */ `
  uniform vec3 planet;
  uniform float radius;
  float seen(vec3 at) {
    vec3 way = at - cameraPosition;
    vec3 ray = normalize(way);
    vec3 to = planet - cameraPosition;
    float along = dot(to, ray);
    float miss = length(to - ray * along) / radius;
    float edge = fwidth(miss);
    return along > length(way) ? 1.0 : smoothstep(1.0 - edge, 1.0, miss);
  }`;

const NOISE = /* glsl */ `
  // Whole numbers: with decimals, rounding would tear the clouds along the cells.
  float hash(vec3 p) {
    uvec3 q = uvec3(ivec3(p)) * uvec3(1597334673u, 3812015801u, 2798796415u);
    uint n = (q.x ^ q.y ^ q.z) * 1597334673u;
    return float(n >> 8) / 16777215.0;
  }
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.0), f.x), f.y),
      f.z);
  }
  const mat3 TURN = mat3(0.0, 0.8, 0.6, -0.8, 0.36, -0.48, -0.6, -0.48, 0.64);
  float clouds(vec3 p, int octaves) {
    float sum = 0.0;
    float strength = 0.5;
    for (int i = 0; i < 6; i++) {
      if (i >= octaves) break;
      sum += strength * noise(p);
      p = TURN * p * 2.03 + 3.7;
      strength *= 0.5;
    }
    return sum;
  }`;

const facing = new THREE.PlaneGeometry(2, 2);
const color = (hex: string) => ({ value: new THREE.Color(hex) });

/** One world: the globe, its moons and the rings of the chart around it. */
export class Planet {
  readonly object = new THREE.Group();
  readonly centre = new THREE.Vector3();
  readonly radius: number;
  /** 1 at full size. */
  size = 1;
  /** Grows under the mouse. */
  swell = 1;
  /** How much the rings show: on the chart a world is a star, without rings. */
  ringed = 0;
  private readonly reach = { value: 1 };
  private readonly plain = { value: 0 };
  private readonly body: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly moons: { mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; moon: Moon }[];
  private readonly spin = { value: new THREE.Matrix3() };
  private readonly axis: THREE.Quaternion;

  constructor(
    readonly world: World,
    charted: boolean,
    private readonly order: number,
  ) {
    this.radius = world.radius;
    this.axis = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 0, 0.18 + (order % 3) * 0.12));
    this.body = this.globe();
    this.moons = (world.look.moons ?? []).map((moon) => ({ moon, mesh: this.moon(moon) }));
    this.object.add(this.body, ...this.moons.map((m) => m.mesh), this.ring(charted, 0));
    if (charted) this.object.add(this.ring(charted, 1));
  }

  /** The radius as it is seen now. */
  get shown() {
    return this.radius * this.size * this.swell;
  }

  moveTo(x: number, y: number, z: number) {
    this.centre.set(x, y, z);
    for (const child of this.object.children) if (child.name === 'ring') child.position.copy(this.centre);
  }

  update(camera: THREE.Camera) {
    const radius = this.shown;
    this.reach.value = radius;
    this.plain.value = this.ringed;
    const time = shared.time.value;
    const turn = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      time * 0.035 + this.order,
    );
    // From the world to the ground: the shader reads the lands at the turned point.
    const toGround = this.axis.clone().multiply(turn).invert();
    this.spin.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(toGround));
    // Close to a globe its edge covers more than its radius.
    const far = camera.position.distanceTo(this.centre);
    const rim = (radius * far) / Math.sqrt(Math.max(0.05, far * far - radius * radius));
    this.body.material.uniforms.size!.value = rim * 1.6;
    for (const child of this.object.children) if (child.name === 'ring') child.scale.setScalar(radius * 1.75);
    for (const { mesh, moon } of this.moons) {
      const angle = time * moon.speed * 0.5 + moon.distance * 9;
      mesh.material.uniforms.size!.value = moon.size * radius;
      const place = mesh.material.uniforms.centre!.value as THREE.Vector3;
      place
        .set(Math.cos(angle), 0, Math.sin(angle))
        .multiplyScalar(moon.distance * radius)
        .applyQuaternion(this.axis)
        .add(this.centre);
    }
  }

  private globe() {
    const { look } = this.world;
    const mesh = new THREE.Mesh(
      facing,
      new THREE.ShaderMaterial({
        ...ink,
        uniforms: {
          centre: { value: this.centre },
          radius: this.reach,
          size: { value: this.radius * 1.6 },
          time: shared.time,
          spin: this.spin,
          light: { value: LIGHT },
          seed: { value: this.order * 5.31 + 1.7 },
          sea: color(look.sea),
          land: color(look.land),
          high: color(look.high),
          ice: color(look.ice),
          cloud: color(look.cloud),
          glow: color(look.glow),
          water: { value: look.water },
          cover: { value: look.clouds },
          detail: { value: look.detail },
          continent: { value: look.continent ? 1 : 0 },
          embers: { value: look.embers ?? 0 },
        },
        vertexShader: FACING,
        fragmentShader: /* glsl */ `
          varying vec3 at;
          uniform vec3 centre, light, sea, land, high, ice, cloud, glow;
          uniform float radius, time, seed, water, cover, detail, continent, embers;
          uniform mat3 spin;
          ${NOISE}
          float ground(vec3 p, vec3 bend, int octaves) {
            float height = clouds(p * detail + seed + bend * 1.6, octaves);
            return mix(height, height * 0.62 + smoothstep(0.25, 0.95, dot(p, vec3(0.45, 0.2, 0.87))) * 0.36, continent);
          }
          void main() {
            vec3 ray = normalize(at - cameraPosition);
            vec3 to = centre - cameraPosition;
            vec3 nearest = ray * dot(to, ray) - to;
            float miss = length(nearest) / radius;
            float edge = fwidth(miss);
            float body = 1.0 - smoothstep(1.0 - edge, 1.0, miss);
            // Air shines outside the globe, on the side of the sun.
            float side = dot(normalize(nearest), light) * 0.5 + 0.5;
            float air = exp(-max(miss - 1.0, 0.0) * 9.0) * smoothstep(1.55, 1.2, miss) * (0.08 + side * side * 0.75);
            vec3 halo = glow * air * (1.0 - body);
            if (body <= 0.0) {
              gl_FragColor = vec4(halo, 0.0);
              return;
            }
            vec3 normal = nearest / radius - ray * sqrt(max(0.0, 1.0 - miss * miss));
            vec3 p = spin * normal;
            vec3 toLight = spin * light;
            vec3 bend = vec3(clouds(p * detail + 4.1 + seed, 3), clouds(p * detail + 9.3 + seed, 3), clouds(p * detail + 15.8 + seed, 3)) - 0.45;
            float height = ground(p, bend, 6);
            float shore = smoothstep(water - 0.012, water + 0.012, height);
            float relief = (height - ground(normalize(p + toLight * 0.025), bend, 5)) * 7.0;
            vec3 soil = mix(land, high, smoothstep(water + 0.02, water + 0.2, height));
            soil *= 1.0 + clamp(relief, -0.5, 0.22);
            vec3 deep = sea * mix(1.35, 0.7, smoothstep(0.0, 0.22, water - height));
            vec3 surface = mix(deep, soil, shore);
            surface = mix(surface, ice, smoothstep(0.86, 0.95, abs(p.y) + (height - 0.45) * 0.35));

            float day = smoothstep(-0.12, 0.62, dot(normal, light));
            // The sea mirrors the sun.
            float shine = pow(max(dot(reflect(ray, normal), light), 0.0), 40.0) * (1.0 - shore);
            surface += glow * shine * 0.22;

            vec3 wind = p * vec3(1.7, 3.6, 1.7) + bend * 1.4 + vec3(time * 0.012, seed, 0.0);
            float veil = smoothstep(1.02 - cover, 1.32 - cover, clouds(wind, 5) * 1.35);
            surface = mix(surface, cloud, veil * 0.82);

            vec3 lit = surface * (0.03 + day);
            float spots = smoothstep(0.76, 0.9, noise(p * 13.0 + seed)) * shore;
            float cracks = smoothstep(0.045, 0.0, abs(clouds(p * 5.0 + bend * 2.0, 4) - 0.46)) * shore * 0.35;
            lit += vec3(1.0, 0.34, 0.1) * (spots + cracks) * embers * (1.0 - veil * 0.7) * (1.15 - day);
            float rim = pow(1.0 - max(dot(normal, -ray), 0.0), 3.2);
            lit += glow * rim * (0.05 + day * 0.6);
            gl_FragColor = vec4(lit * body + halo, body);
          }`,
      }),
    );
    mesh.frustumCulled = false;
    return mesh;
  }

  private moon({ color: hex, size }: Moon) {
    const mesh = new THREE.Mesh(
      facing,
      new THREE.ShaderMaterial({
        ...ink,
        uniforms: {
          centre: { value: new THREE.Vector3() },
          size: { value: size * this.radius },
          planet: { value: this.centre },
          radius: this.reach,
          light: { value: LIGHT },
          tint: color(hex),
        },
        vertexShader: FACING,
        fragmentShader: /* glsl */ `
          varying vec3 at;
          varying vec2 local;
          uniform vec3 light, tint;
          ${VEILED}
          void main() {
            float d = length(local);
            float edge = fwidth(d);
            float body = (1.0 - smoothstep(1.0 - edge * 1.5, 1.0, d)) * seen(at);
            vec3 normal = vec3(local, sqrt(max(0.0, 1.0 - d * d)));
            float day = smoothstep(-0.1, 0.8, dot(normal, normalize(mat3(viewMatrix) * light)));
            gl_FragColor = vec4(tint * (0.08 + day) * body, body);
          }`,
      }),
    );
    mesh.renderOrder = 1;
    mesh.frustumCulled = false;
    return mesh;
  }

  /** A charted world has two whole rings with a scale. The others have a dashed one. */
  private ring(charted: boolean, index: number) {
    const mesh = new THREE.Mesh(
      facing,
      new THREE.ShaderMaterial({
        ...ink,
        side: THREE.DoubleSide,
        uniforms: {
          planet: { value: this.centre },
          radius: this.reach,
          turn: shared.turn,
          whole: { value: charted ? 1 : 0 },
          way: { value: index ? -6 : 6 },
          reach: { value: index ? 0.78 : 0.9 },
          plain: this.plain,
        },
        vertexShader: /* glsl */ `
          varying vec3 at;
          varying vec2 local;
          void main() {
            local = position.xy;
            vec4 place = modelMatrix * vec4(position, 1.0);
            at = place.xyz;
            gl_Position = projectionMatrix * viewMatrix * place;
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 at;
          varying vec2 local;
          uniform float turn, whole, way, reach, plain;
          ${VEILED}
          void main() {
            float r = length(local);
            float width = fwidth(r);
            float line = smoothstep(width * 1.5, width * 0.5, abs(r - reach));
            float angle = (atan(local.y, local.x) + turn * way) / 6.2831853;
            float dash = smoothstep(0.42, 0.46, abs(fract(angle * 40.0) - 0.5) * 2.0);
            float gap = (0.5 - abs(fract(angle * 36.0) - 0.5)) / 36.0 * 6.2831853 * r;
            float tick = smoothstep(width * 1.4, width * 0.5, gap) * step(reach, r) * step(r, reach + 0.045);
            float mark = max(line, tick) * whole + line * dash * (1.0 - whole);
            float light = mark * mix(0.5, 0.8, whole) * seen(at) * plain;
            if (light <= 0.0) discard;
            gl_FragColor = vec4(vec3(0.98, 0.84, 0.56) * light, light);
          }`,
      }),
    );
    mesh.name = 'ring';
    mesh.rotation.set(index ? -0.35 : -1.18, index ? 1.05 : 0.15 + (this.order % 3) * 0.24, 0);
    mesh.renderOrder = 2;
    return mesh;
  }
}
