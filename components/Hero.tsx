import React, { useRef, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Award, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';

const useShaderBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl2');
    if (!gl) return;

    const vsSource = `#version 300 es
    precision highp float;
    in vec4 position;
    void main(){gl_Position=position;}`;

    const fsSource = `#version 300 es
    precision highp float;
    out vec4 O;
    uniform vec2 resolution;
    uniform float time;
    
    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * resolution.xy) / min(resolution.x, resolution.y);
      float t = time * 0.12;
      vec3 col = vec3(0.01, 0.02, 0.04);
      for(float i=0.; i<5.; i++){
        uv += vec2(sin(t + i * 0.7), cos(t * 0.8 + i * 1.3)) * 0.12;
        float d = length(uv);
        col += 0.004 / d * (0.5 + 0.5 * cos(vec3(0,2,4) + i + t));
      }
      O = vec4(col, 1.0);
    }`;

    const createShader = (gl: WebGL2RenderingContext, type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, createShader(gl, gl.VERTEX_SHADER, vsSource));
    gl.attachShader(program, createShader(gl, gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,1,-1,-1,1,1,1,-1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'resolution');
    const timeLoc = gl.getUniformLocation(program, 'time');

    const render = (now: number) => {
      if (!canvas) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, now * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameRef.current = requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    render(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return canvasRef;
};

const Hero: React.FC = () => {
  const canvasRef = useShaderBackground();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-20 lg:pt-24 pb-10 overflow-hidden bg-slate-950">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-[0.25em] mb-5 shadow-2xl"
            >
              <Sparkles size={14} className="animate-pulse" /> 
              2+ Years Experience @ PragadasTech
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-5 leading-[0.9] select-none">
              Raju <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600">Gaddam</span>
            </h1>
            
            <p className="text-lg lg:text-xl font-medium text-slate-300 mb-6 leading-relaxed max-w-xl">
              Architecting <span className="text-white border-b-2 border-blue-500/20">Production-Grade Ecosystems</span> with FastAPI, React & Flutter.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#experience"
                onClick={(e) => handleScrollTo(e, 'experience')}
                className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center gap-3 shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all"
              >
                Experience <ArrowRight size={18} />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="px-10 py-4 bg-slate-900 border border-white/10 text-white rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center gap-3 hover:bg-slate-800 transition-colors"
              >
                Contact Me <Mail size={18} />
              </motion.a>
            </div>

            <div className="flex items-center gap-10">
              {[
                { icon: <Github size={22} />, href: CONTACT_INFO.github },
                { icon: <Linkedin size={22} />, href: CONTACT_INFO.linkedin },
                { icon: <Mail size={22} />, href: `mailto:${CONTACT_INFO.email}` }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 + (i * 0.1) }}
                  whileHover={{ y: -5, color: '#60a5fa' }}
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 transition-all flex items-center gap-2 group"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative z-10 overflow-hidden rounded-[3rem] bg-slate-900 aspect-[4/5] w-full max-w-sm lg:max-w-md shadow-[0_0_80px_rgba(37,99,235,0.2)] ring-1 ring-white/10 group transition-all duration-500 hover:ring-blue-500/30">
              <img
                src="/raju-hero.png"
                alt="Raju Gaddam Professional Office Portrait"
                className="w-full h-full object-cover object-top transition-all duration-1000 group-hover:scale-[1.03]"
              />
              {/* Subtle Overlay to blend with dark theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
            </div>
            
            {/* Experience Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-4 md:-left-6 z-20 bg-slate-900/90 backdrop-blur-2xl p-4 lg:p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 flex items-center gap-3"
            >
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-xl">
                <Award size={22} />
              </div>
              <div>
                <p className="text-lg font-black text-white leading-none tracking-tighter">B.Tech</p>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.25em] mt-1">2024 Honors</p>
              </div>
            </motion.div>

            {/* Accent Blur behind the image */}
            <div className="absolute -top-10 -right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;