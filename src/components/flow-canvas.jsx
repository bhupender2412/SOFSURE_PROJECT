import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

const FRAG = `
precision mediump float;
uniform vec2 r;
uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=vec2(uv.x*.55,uv.y*3.2);
  p.y+=.3*sin(uv.x*1.7+t*.12)+uv.x*.35;
  float a=fbm(p+vec2(t*.05,t*.015));
  float b=fbm(p*vec2(.6,1.9)+vec2(-t*.035,4.)+a);
  vec3 navy=vec3(.15,.26,.46);
  vec3 mid=vec3(.29,.47,.74);
  vec3 light=vec3(.5,.62,.84);
  vec3 pale=vec3(.86,.86,.93);
  vec3 c=mix(navy,mid,smoothstep(.25,.6,a));
  c=mix(c,light,smoothstep(.5,.82,b));
  c=mix(c,pale,smoothstep(.62,.9,a*b*2.1)*.75);
  c*=.82+.18*uv.y;
  gl_FragColor=vec4(c,1.);
}`

export function FlowCanvas({ className }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const compile = (type, source) => {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      return shader
    }
    const program = gl.createProgram()
    const vs = compile(gl.VERTEX_SHADER, VERT)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG)
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uRes = gl.getUniformLocation(program, 'r')
    const uTime = gl.getUniformLocation(program, 't')

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 3))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 3))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const draw = (time) => {
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, time / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let running = false
    const loop = (time) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || still) return
      running = true
      frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    resize()
    draw(4000)
    canvas.style.opacity = '1'

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (!running) draw(4000)
    })
    resizeObserver.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    visibility.observe(canvas)

    return () => {
      stop()
      resizeObserver.disconnect()
      visibility.disconnect()
      gl.deleteBuffer(buffer)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteProgram(program)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn('size-full opacity-0 transition-opacity duration-1000', className)}
    />
  )
}
