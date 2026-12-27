import gsap from 'gsap';
import * as THREE from 'three';
import { ink, reducedMotion, shared } from './shared';

/** The way of one person through the worlds: dashes that flow from each stop to the next. */
export class Trail {
  readonly object = new THREE.Group();
  private readonly length = { value: 0 };

  /** Draws the way through these points, in order. */
  draw(stops: THREE.Vector3[]) {
    this.clear();
    let walked = 0;
    stops.slice(1).forEach((to, i) => {
      const from = stops[i]!;
      const gap = from.distanceTo(to);
      // Legs bend in turn, so a way back is not hidden under the way there.
      const middle = from.clone().add(to).multiplyScalar(0.5);
      const side = new THREE.Vector3(from.y - to.y, to.x - from.x, 0).normalize();
      middle.addScaledVector(side, gap * (i % 2 ? 0.16 : 0.24));
      const curve = new THREE.QuadraticBezierCurve3(from, middle, to);
      const span = curve.getLength();
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 72, 0.3, 6),
        new THREE.ShaderMaterial({
          ...ink,
          uniforms: {
            time: shared.time,
            reached: this.length,
            start: { value: walked },
            span: { value: span },
          },
          vertexShader: /* glsl */ `
            uniform float start, span;
            varying float along;
            void main() {
              along = start + uv.x * span;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }`,
          fragmentShader: /* glsl */ `
            uniform float time, reached;
            varying float along;
            void main() {
              if (along > reached) discard;
              float step = fract((along - time * 2.2) / 3.4);
              float dash = smoothstep(0.0, 0.08, step) * smoothstep(0.66, 0.58, step);
              float head = smoothstep(reached - 7.0, reached, along);
              float light = clamp(0.16 + dash * 0.8 + head, 0.0, 1.0);
              gl_FragColor = vec4(vec3(1.0, 0.95, 0.88) * light, light);
            }`,
        }),
      );
      tube.frustumCulled = false;
      this.object.add(tube);
      walked += span;
    });
    this.length.value = 0;
    gsap.to(this.length, {
      value: walked + 8,
      duration: reducedMotion() ? 0 : Math.min(6, 1.2 + stops.length * 0.6),
      delay: reducedMotion() ? 0 : 0.5,
      ease: 'power1.inOut',
      overwrite: true,
    });
  }

  clear() {
    for (const tube of this.object.children as THREE.Mesh<THREE.TubeGeometry, THREE.ShaderMaterial>[]) {
      tube.geometry.dispose();
      tube.material.dispose();
    }
    this.object.clear();
  }
}
