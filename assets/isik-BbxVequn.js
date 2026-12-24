import{A as e,E as t,d as n,g as r,l as i}from"./index-BPZGLnAf.js";var a=e.shadowmap_pars_fragment;a=a.replace(`#ifdef USE_SHADOWMAP`,`#ifdef USE_SHADOWMAP
  #ifndef GOLGE_ORNEK
    #define GOLGE_ORNEK 20
  #endif
  vec2 gVogel(int i, float n, float f){ float r = sqrt((float(i)+.5)/n), t = float(i)*2.39996323+f; return r*vec2(cos(t),sin(t)); }
  float yumusakGolge(sampler2D sm, vec3 c, vec3 dx, vec3 dy){
    float det = dx.x*dy.y - dx.y*dy.x;                         // yüzeyin gölge haritasındaki eğimi
    vec2 eg = abs(det) > 1e-12 ? vec2(dy.y*dx.z - dx.y*dy.z, dx.x*dy.z - dy.x*dx.z)/det : vec2(0.);
    eg = clamp(eg, -2.5, 2.5);
    float f = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.2831853;
    float top = 0., say = 0.;
    for(int i=0;i<12;i++){ vec2 o = gVogel(i,12.,f)*.009; float d = unpackRGBAToDepth(texture2DLodEXT(sm, c.xy+o, 0.)); if(d < c.z + dot(o,eg)){ top += d - dot(o,eg); say += 1.; } }
    if(say < .5) return 1.;
    float yay = clamp((c.z - top/say)*.17, .0007, .0088), s = 0.;
    for(int i=0;i<GOLGE_ORNEK;i++){ vec2 o = gVogel(i,float(GOLGE_ORNEK),f)*yay; s += step(c.z + dot(o,eg), unpackRGBAToDepth(texture2DLodEXT(sm, c.xy+o, 0.))); }
    return s/float(GOLGE_ORNEK);
  }`),a=a.replace(`#if defined( SHADOWMAP_TYPE_PCF )`,`#if 1
    shadow = yumusakGolge(shadowMap, shadowCoord.xyz, gDx, gDy);
  #elif defined( SHADOWMAP_TYPE_PCF )`),a=a.replace(`shadowCoord.xyz /= shadowCoord.w;`,`shadowCoord.xyz /= shadowCoord.w;
 vec3 gDx = dFdx(shadowCoord.xyz), gDy = dFdy(shadowCoord.xyz);`),e.shadowmap_pars_fragment=a;function o(e){let a=new n(`#fff4e2`,2.85);a.position.set(-12,22,25),a.target.position.set(0,2.5,4.5),a.castShadow=!0;let o=a.shadow;o.mapSize.set(2048,2048),o.bias=-.0012,o.normalBias=0,Object.assign(o.camera,{left:-17,right:17,top:15,bottom:-15,near:8,far:62});let s=new r(`#dfe6ff`,`#ffd9c2`,1.55);e.add(a,a.target,s);let c=[0,1,2].map(()=>{let n=new t(`#ffb25a`,0,9,1.6);return e.add(n),n}),l=[new i(`#fff4e2`),new i(`#8ea2ff`)],u=[new i(`#dfe6ff`),new i(`#5a62c8`)],d=[new i(`#ffd9c2`),new i(`#5b3a78`)];return{gunes:a,gok:s,lamba:c,gece(e){a.color.copy(l[0]).lerp(l[1],e),a.intensity=2.85-2.05*e,s.color.copy(u[0]).lerp(u[1],e),s.groundColor.copy(d[0]).lerp(d[1],e),s.intensity=1.55-.8*e}}}export{o as isiklar};