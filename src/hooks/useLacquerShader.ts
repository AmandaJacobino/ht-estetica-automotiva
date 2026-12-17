import { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

/** Liquid red lacquer. `N` is 1 on narrow screens, where the text sits below the reflections. */
const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 S,M;uniform float T,N;
#define BASE vec3(.62,.0,.0)
#define HOT vec3(.75,.03,.02)
#define SOFT .6
float F(vec2 p){for(int i=1;i<6;i++){float k=float(i);p+=.62/k*sin(k*1.25*p.yx+T*.22*vec2(1.,-.8)+k*vec2(1.7,2.9));}return .5*sin(p.x*1.1+p.y*.9)+.22*sin(p.y*1.7-p.x*.5);}
vec3 lacquer(vec2 p){float e=.012;float h=F(p);vec2 g=vec2(F(p+vec2(e,0))-h,F(p+vec2(0,e))-h)/e;
vec3 n=normalize(vec3(-g*.85,1.));vec3 r=reflect(vec3(0,0,-1),n);r.xy+=(M-.5)*.7;
float soft=1.-smoothstep(.10,.15,abs(r.y-.5+.15*r.x));
float strip=1.-smoothstep(.015,.04,abs(r.y+.38-.2*r.x));float rim=pow(1.-n.z,2.2);
vec3 c=BASE*(.25+.75*smoothstep(-.7,.9,n.y+.35*n.x+.15));c+=HOT*rim*.9;c+=vec3(1.,.95,.93)*(soft*SOFT*smoothstep(.15,.6,length(r.xy)));c+=vec3(1.,.55,.5)*strip*.6;return c;}
void main(){vec2 u=gl_FragCoord.xy/S;float A=S.x/S.y;
vec2 p=(u-.5)*vec2(A,1.)*mix(2.1,2.3,N)+vec2(1.3,.4);vec3 c=lacquer(p);
if(N>.5){c*=smoothstep(.36,.72,u.y);}else{c*=mix(.10,1.,smoothstep(.30,.62,u.x+.10*(u.y-.5)));c*=smoothstep(-.05,.2,u.y);}
gl_FragColor=vec4(pow(c,vec3(.9)),1.);}
`;

const NARROW = '(max-width: 899px)';
const FRAME_MS = 30;

/**
 * Draws the hero background. Without WebGL the canvas stays transparent and the
 * CSS gradient behind it remains. The animation stops off screen and with reduced motion.
 */
export function useLacquerShader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { antialias: false });
    if (!canvas || !gl) return;
    gl.getExtension('OES_standard_derivatives');

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.bindAttribLocation(program, 0, 'a');
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const size = gl.getUniformLocation(program, 'S');
    const pointer = gl.getUniformLocation(program, 'M');
    const time = gl.getUniformLocation(program, 'T');
    const narrowFlag = gl.getUniformLocation(program, 'N');
    const narrow = matchMedia(NARROW);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    const current = [0.5, 0.5];
    const target = [0.5, 0.5];
    let elapsed = 14;
    let last = 0;
    let frame = 0;
    let visible = true;

    const draw = () => {
      const scale = narrow.matches ? 1.25 : 0.75;
      const width = Math.max(2, Math.round(canvas.offsetWidth * scale));
      const height = Math.max(2, Math.round(canvas.offsetHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(size, width, height);
      gl.uniform2f(pointer, current[0]!, current[1]!);
      gl.uniform1f(time, elapsed);
      gl.uniform1f(narrowFlag, narrow.matches ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      elapsed += Math.min(0.1, (now - last) / 1000);
      last = now;
      current[0]! += (target[0]! - current[0]!) * 0.06;
      current[1]! += (target[1]! - current[1]!) * 0.06;
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target[0] = (event.clientX - box.left) / box.width;
      target[1] = 1 - (event.clientY - box.top) / box.height;
    };

    const visibility = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1]!.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(draw);
    const host = canvas.parentElement!;

    visibility.observe(canvas);
    resize.observe(canvas);
    reduced.addEventListener('change', sync);
    host.addEventListener('pointermove', onPointerMove);
    draw();
    sync();

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      reduced.removeEventListener('change', sync);
      host.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return ref;
}
