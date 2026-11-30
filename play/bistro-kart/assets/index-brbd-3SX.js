const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SkeletonUtils-B5H_jSZe.js","./rolldown-runtime-DK3Fl9T5.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{$ as t,$n as n,A as r,An as i,At as a,B as o,Bn as s,C as c,Cn as l,Cr as u,Ct as d,D as f,Dn as p,Dt as m,E as h,Er as g,Et as _,F as v,Fn as y,Ft as b,G as x,Gn as S,Gt as C,H as w,Hn as T,I as E,In as D,It as O,Jn as k,K as A,Kn as j,Kt as ee,L as te,Ln as ne,Lt as re,M as ie,Mt as ae,N as M,Nt as oe,O as se,On as N,Ot as ce,P as le,Pt as ue,Q as de,Qn as fe,R as pe,Rn as me,Rt as he,S as ge,Sn as _e,Sr as ve,St as ye,T as be,Tn as xe,Tr as P,Tt as Se,U as Ce,Un as we,Vt as Te,W as Ee,Wn as De,X as Oe,Xn as ke,Y as Ae,Yn as je,Z as F,Zn as Me,_ as I,_r as Ne,_t as L,a as R,ar as Pe,at as Fe,b as z,br as B,bt as Ie,c as Le,cr as Re,ct as ze,d as V,dr as Be,dt as Ve,er as He,et as Ue,fr as We,ft as Ge,g as Ke,gr as qe,gt as Je,h as Ye,hr as Xe,ht as H,i as Ze,ir as Qe,it as $e,j as et,jt as tt,k as nt,kn as rt,kt as it,l as at,lr as U,lt as ot,m as st,mr as ct,mt as lt,n as ut,nr as dt,nt as ft,o as pt,or as mt,ot as ht,p as gt,pr as _t,pt as vt,q as yt,qn as bt,rt as xt,s as St,sr as Ct,st as wt,tt as Tt,u as Et,ur as Dt,ut as Ot,v as kt,vr as At,vt as jt,w as Mt,wn as Nt,wr as Pt,wt as Ft,x as It,xr as Lt,xt as Rt,y as zt,yr as Bt,yt as Vt,z as Ht,zn as Ut,zt as Wt}from"./SkeletonUtils-B5H_jSZe.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Gt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Kt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},G={common:{diffuse:{value:new I(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new I(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new I(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},qt={basic:{uniforms:u([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:u([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new I(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:u([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:u([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:u([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new I(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:u([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:u([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:u([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:u([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:u([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:u([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:u([G.common,G.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:u([G.lights,G.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};qt.physical={uniforms:u([qt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var Jt={r:0,b:0,g:0},Yt=new Je,Xt=new H;Xt.set(-1,0,0,0,1,0,0,0,1);function Zt(e,t,n,r,i,a){let o=new I(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new L(new at(1,1,1),new me({name:`BackgroundCubeMaterial`,uniforms:Xe(qt.backgroundCube.uniforms),vertexShader:qt.backgroundCube.vertexShader,fragmentShader:qt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Xt),l.material.toneMapped=kt.getTransfer(i.colorSpace)!==D,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new L(new oe(2,2),new me({name:`BackgroundMaterial`,uniforms:Xe(qt.background.uniforms),vertexShader:qt.background.vertexShader,fragmentShader:qt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=kt.getTransfer(i.colorSpace)!==D,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Jt,Lt(e)),n.buffers.color.setClear(Jt.r,Jt.g,Jt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Qt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function $t(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function en(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(P(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function tn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ae,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nn=class extends _t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ge(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new at(5,5,5),i=new me({name:`CubemapFromEquirect`,uniforms:Xe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new L(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ht),new z(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rn=256,an=3,on=20,sn=256,cn=16,ln=3,un=new U,dn=new I,fn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new z(1,10,null),this._boxMesh=new L(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=un}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dn));let h=new z(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rn,Bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?rn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pn(e,!1,!1),n=Math.log2(e)-an;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hn(),this._integrationMaterial=gn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ln)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_n());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function pn(e,t,n){return new nn(e,{minFilter:wt,generateMipmaps:t,type:Ce,colorSpace:ot,depthBuffer:n})}function mn(e,t,n){return new me({name:e,uniforms:t,vertexShader:W.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hn(){return mn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gn(){return mn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cn}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _n(){return mn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${on}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vn(){return mn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yn(){return mn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new nn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&g(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?fe:Me)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Cn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function wn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:At(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Tn(e,t,n){let r=new WeakMap,i=new Dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new be(h,p,m,u);g.type=pe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Re(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function En(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Dn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function On(e,t,n,i,o,s){let c=new _t(t,n,{type:e,depthBuffer:o,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new V;f.setAttribute(`position`,new te([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new te([0,2,0,0,2,0],2));let p=new Nt({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new L(f,p),h=new a(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=c.width,n=c.height;x.length>0&&l===null&&(l=new _t(t,n,{type:Ce,depthBuffer:!1,stencilBuffer:!1}),u=new _t(t,n,{type:Ce,depthBuffer:!1,stencilBuffer:!1}));let i=o===!0&&x.some(e=>e.needsDepthTexture===!0);i!==(c.depthTexture!==null)&&(i===!0&&d===null&&(d=new et(t,n),s===!0&&(d.format=r,d.type=dt)),c.dispose(),c.depthTexture=i?d:null,c.resolveDepthBuffer=i,c.storeMultisampledDepthBuffer=i);for(let e=0;e<x.length;e++){let r=x[e];r.setSize&&r.setSize(t,n),i&&r.needsDepthTexture===!0&&r.setDepthTexture&&r.setDepthTexture(d)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(c),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=c,r=l;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},kt.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Dn[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),p.dispose()}}var kn=new bt,An=new et(1,1),jn=new It(1),Mn=new be,Nn=new Mt,Pn=new ge,Fn=[],In=[],Ln=new Float32Array(16),Rn=new Float32Array(9),zn=new Float32Array(4);function Bn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Fn[i];if(a===void 0&&(a=new Float32Array(i),Fn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Vn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Hn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Un(e,t){let n=In[t];n===void 0&&(n=new Int32Array(t),In[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Wn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2fv(this.addr,t),Hn(n,t)}}function Kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Vn(n,t))return;e.uniform3fv(this.addr,t),Hn(n,t)}}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4fv(this.addr,t),Hn(n,t)}}function Jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;zn.set(r),e.uniformMatrix2fv(this.addr,!1,zn),Hn(n,r)}}function Yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;Rn.set(r),e.uniformMatrix3fv(this.addr,!1,Rn),Hn(n,r)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;Ln.set(r),e.uniformMatrix4fv(this.addr,!1,Ln),Hn(n,r)}}function Zn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2iv(this.addr,t),Hn(n,t)}}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vn(n,t))return;e.uniform3iv(this.addr,t),Hn(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4iv(this.addr,t),Hn(n,t)}}function tr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2uiv(this.addr,t),Hn(n,t)}}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vn(n,t))return;e.uniform3uiv(this.addr,t),Hn(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4uiv(this.addr,t),Hn(n,t)}}function ar(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ar(An):kn,n.setTexture2D(t||a,i)}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Nn,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ar(jn):Pn,n.setTextureCube(t||a,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Mn,i)}function ur(e){switch(e){case 5126:return Wn;case 35664:return Gn;case 35665:return Kn;case 35666:return qn;case 35674:return Jn;case 35675:return Yn;case 35676:return Xn;case 5124:case 35670:return Zn;case 35667:case 35671:return Qn;case 35668:case 35672:return $n;case 35669:case 35673:return er;case 5125:return tr;case 36294:return nr;case 36295:return rr;case 36296:return ir;case 35678:case 36198:case 36298:case 36306:case 35682:return or;case 35679:case 36299:case 36307:return sr;case 35680:case 36300:case 36308:case 36293:return cr;case 36289:case 36303:case 36311:case 36292:return lr}}function dr(e,t){e.uniform1fv(this.addr,t)}function fr(e,t){let n=Bn(t,this.size,2);e.uniform2fv(this.addr,n)}function pr(e,t){let n=Bn(t,this.size,3);e.uniform3fv(this.addr,n)}function mr(e,t){let n=Bn(t,this.size,4);e.uniform4fv(this.addr,n)}function hr(e,t){let n=Bn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gr(e,t){let n=Bn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _r(e,t){let n=Bn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vr(e,t){e.uniform1iv(this.addr,t)}function yr(e,t){e.uniform2iv(this.addr,t)}function br(e,t){e.uniform3iv(this.addr,t)}function xr(e,t){e.uniform4iv(this.addr,t)}function Sr(e,t){e.uniform1uiv(this.addr,t)}function Cr(e,t){e.uniform2uiv(this.addr,t)}function wr(e,t){e.uniform3uiv(this.addr,t)}function Tr(e,t){e.uniform4uiv(this.addr,t)}function Er(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ar(An):kn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dr(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Nn,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ar(jn):Pn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Mn,a[e])}function Ar(e){switch(e){case 5126:return dr;case 35664:return fr;case 35665:return pr;case 35666:return mr;case 35674:return hr;case 35675:return gr;case 35676:return _r;case 5124:case 35670:return vr;case 35667:case 35671:return yr;case 35668:case 35672:return br;case 35669:case 35673:return xr;case 5125:return Sr;case 36294:return Cr;case 36295:return wr;case 36296:return Tr;case 35678:case 36198:case 36298:case 36306:case 35682:return Er;case 35679:case 36299:case 36307:return Dr;case 35680:case 36300:case 36308:case 36293:return Or;case 36289:case 36303:case 36311:case 36292:return kr}}var jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ur(t.type)}},Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ar(t.type)}},Nr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pr=/(\w+)(\])?(\[|\.)?/g;function Fr(e,t){e.seq.push(t),e.map[t.id]=t}function Ir(e,t,n){let r=e.name,i=r.length;for(Pr.lastIndex=0;;){let a=Pr.exec(r),o=Pr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fr(n,l===void 0?new jr(s,e,t):new Mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nr(s),Fr(n,e)),n=e}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ir(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zr=37297,Br=0;function Vr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hr=new H;function Ur(e){kt._getMatrix(Hr,kt.workingColorSpace,e);let t=`mat3( ${Hr.elements.map(e=>e.toFixed(4))} )`;switch(kt.getTransfer(e)){case Ot:return[t,`LinearTransferOETF`];case D:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vr(e.getShaderSource(t),r)}return i}function Gr(e,t){let n=Ur(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Kr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qr(e,t){let n=Kr[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jr=new U;function Yr(){return kt.getLuminanceCoefficients(Jr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jr.x.toFixed(4)}, ${Jr.y.toFixed(4)}, ${Jr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($r).join(`
`)}function Zr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $r(e){return e!==``}function ei(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ti(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ni=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(ni,ii)}function ii(e,t){let n=W[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ri(n)}var ai=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oi(e){return e.replace(ai,si)}function si(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ci(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var li={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ui(e){return li[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var di={302:`ENVMAP_MODE_REFRACTION`};function fi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:di[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var pi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:pi[e.combine]||`ENVMAP_BLENDING_NONE`}function hi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ui(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=fi(n),d=mi(n),f=Xr(n),p=Zr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($r).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($r).join(`
`),g.length>0&&(g+=`
`)):(h=[ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($r).join(`
`),g=[ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:qr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,Gr(`linearToOutputTexel`,n.outputColorSpace),Yr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($r).join(`
`)),o=ri(o),o=ei(o,n),o=ti(o,n),s=ri(s),s=ei(s,n),s=ti(s,n),o=oi(o),s=oi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Rr(i,i.VERTEX_SHADER,v),x=Rr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Wr(i,b,`vertex`),n=Wr(i,x,`fragment`);At(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Lr(i,m),w=Qr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,zr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Br++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gi=0,_i=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vi(e),t.set(e,n)),n}},vi=class{constructor(e){this.id=gi++,this.code=e,this.usedTimes=0}};function yi(e){return e===1030||e===37490||e===36285}function bi(e,t,r,i,a,o){let s=new Tt,c=new _i,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(n,a,s,u,d,h){let g=u.fog,_=d.geometry,v=n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial?u.environment:null,y=n.isMeshStandardMaterial||n.isMeshLambertMaterial&&!n.envMap||n.isMeshPhongMaterial&&!n.envMap,b=t.get(n.envMap||v,y),x=p[n.type],S=i.precision;n.precision!==null&&(S=i.getMaxPrecision(n.precision),S!==n.precision&&P(`WebGLProgram.getParameters:`,n.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=qt[x];E=e.vertexShader,D=e.fragmentShader}else{E=n.vertexShader,D=n.fragmentShader;let e=c.getVertexShaderStage(n),t=c.getFragmentShaderStage(n);c.update(n,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=d.isInstancedMesh===!0,te=d.isBatchedMesh===!0,ne=!!n.map,re=!!n.matcap,ie=!!b,ae=ie&&b.isPMREMTexture===!0,M=!!n.aoMap,oe=!!n.lightMap,se=!!n.bumpMap&&n.wireframe===!1,N=!!n.normalMap,ce=!!n.displacementMap,le=!!n.emissiveMap,ue=!!n.metalnessMap,de=!!n.roughnessMap,fe=n.anisotropy>0,pe=n.clearcoat>0,me=n.diffuseRoughness>0,he=n.dispersion>0,ge=n.retroreflectivity>0,_e=n.iridescence>0,ve=n.sheen>0,ye=n.transmission>0,be=fe&&!!n.anisotropyMap,xe=pe&&!!n.clearcoatMap,Se=pe&&!!n.clearcoatNormalMap,Ce=pe&&!!n.clearcoatRoughnessMap,we=me&&!!n.diffuseRoughnessMap,Te=_e&&!!n.iridescenceMap,Ee=_e&&!!n.iridescenceThicknessMap,De=ve&&!!n.sheenColorMap,Oe=ve&&!!n.sheenRoughnessMap,ke=!!n.specularMap,Ae=!!n.specularColorMap,je=!!n.specularIntensityMap,F=ye&&!!n.transmissionMap,Me=ye&&!!n.thicknessMap,I=!!n.gradientMap,Ne=!!n.alphaMap,L=n.alphaTest>0,R=!!n.alphaHash,Pe=!!n.extensions,Fe=0;n.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let z=ae?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,B={shaderID:x,shaderType:n.type,shaderName:n.name,vertexShader:E,fragmentShader:D,defines:n.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:n.isRawShaderMaterial===!0,glslVersion:n.glslVersion,precision:S,batching:te,batchingColor:te&&d._colorsTexture!==null,instancing:ee,instancingColor:ee&&d.instanceColor!==null,instancingMorph:ee&&d.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:kt.workingColorSpace,alphaToCoverage:!!n.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:ae,envMapMaxLod:ae?z.length-1:null,envMapSize:ae?z[0].width:null,aoMap:M,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:N&&n.normalMapType===1,normalMapTangentSpace:N&&n.normalMapType===0,packedNormalMap:N&&n.normalMapType===0&&yi(n.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:F,thicknessMap:Me,gradientMap:I,opaque:n.transparent===!1&&n.blending===1&&n.alphaToCoverage===!1,alphaMap:Ne,alphaTest:L,alphaHash:R,combine:n.combine,mapUv:ne&&m(n.map.channel),aoMapUv:M&&m(n.aoMap.channel),lightMapUv:oe&&m(n.lightMap.channel),bumpMapUv:se&&m(n.bumpMap.channel),normalMapUv:N&&m(n.normalMap.channel),displacementMapUv:ce&&m(n.displacementMap.channel),emissiveMapUv:le&&m(n.emissiveMap.channel),metalnessMapUv:ue&&m(n.metalnessMap.channel),roughnessMapUv:de&&m(n.roughnessMap.channel),anisotropyMapUv:be&&m(n.anisotropyMap.channel),clearcoatMapUv:xe&&m(n.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(n.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(n.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&m(n.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&m(n.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(n.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(n.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&m(n.sheenRoughnessMap.channel),specularMapUv:ke&&m(n.specularMap.channel),specularColorMapUv:Ae&&m(n.specularColorMap.channel),specularIntensityMapUv:je&&m(n.specularIntensityMap.channel),transmissionMapUv:F&&m(n.transmissionMap.channel),thicknessMapUv:Me&&m(n.thicknessMap.channel),alphaMapUv:Ne&&m(n.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||fe),vertexNormals:!!_.attributes.normal,vertexColors:n.vertexColors,vertexAlphas:n.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!_.attributes.uv&&(ne||Ne),fog:!!g,useFog:n.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:n.wireframe===!1&&(n.flatShading===!0||_.attributes.normal===void 0&&N===!1&&(n.isMeshLambertMaterial||n.isMeshPhongMaterial||n.isMeshStandardMaterial||n.isMeshPhysicalMaterial)),sizeAttenuation:n.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbes:a.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:n.dithering,shadowMapEnabled:e.shadowMap.enabled&&s.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ne&&n.map.isVideoTexture===!0&&kt.getTransfer(n.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&n.emissiveMap.isVideoTexture===!0&&kt.getTransfer(n.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:n.premultipliedAlpha,doubleSided:n.side===2,flipSided:n.side===1,useDepthPacking:n.depthPacking>=0,depthPacking:n.depthPacking||0,index0AttributeName:n.index0AttributeName,extensionClipCullDistance:Pe&&n.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&n.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:n.customProgramCacheKey()};return B.vertexUv1s=l.has(1),B.vertexUv2s=l.has(2),B.vertexUv3s=l.has(3),l.clear(),B}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],r;if(t){let e=qt[t];r=n.clone(e.uniforms)}else r=e.uniforms;return r}function b(t,n){let r=d.get(n);return r===void 0?(r=new hi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function xi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Si(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ci(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Si),r.length>1&&r.sort(t||Ci),i.length>1&&i.sort(t||Ci)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ti(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wi,e.set(t,[i])):n>=r.length?(i=new wi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ei(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new I};break;case`SpotLight`:n={position:new U,direction:new U,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Di(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Oi=0;function ki(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ai(e){let t=new Ei,n=Di(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Je,o=new Je;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ki);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Oi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ji(e){let t=new Ai(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Mi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ji(e),t.set(n,[a])):r>=i.length?(a=new ji(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ni=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pi=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fi=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ii=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Li=new Je,Ri=new U,zi=new U;function Bi(e,t,n){let r=new Ht,i=new Re,a=new Re,o=new Dt,s=new Vt,c=new Ie,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Ni,fragmentShader:Pi}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new V;m.setAttribute(`position`,new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new L(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){P(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new _t(i.x,i.y,{format:_e,type:Ce,minFilter:ht,magFilter:ht,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new et(i.x,i.y,pe),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ft,d.map.depthTexture.magFilter=Ft}else l.isPointLight?(d.map=new nn(i.x),d.map.depthTexture=new It(i.x,Qe)):(d.map=new _t(i.x,i.y),d.map.depthTexture=new et(i.x,i.y,Qe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ht,d.map.depthTexture.magFilter=ht):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ft,d.map.depthTexture.magFilter=Ft);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ri.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ri),zi.copy(e.position),zi.add(Fi[t]),e.up.copy(Ii[t]),e.lookAt(zi),e.updateMatrixWorld(),n.makeTranslation(-Ri.x,-Ri.y,-Ri.z),Li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Li,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new _t(i.x,i.y,{format:_e,type:Ce}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Vi(e,t){function n(){let t=!1,n=new Dt,r=null,i=new Dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),te=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),te=ne>=1);let ie=null,ae={},M=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Dt().fromArray(M),N=new Dt().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:At(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:At(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:At(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:At(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),P(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(te&&e.lineWidth(t),k=t)}function P(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Se(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),ie!==t&&(e.activeTexture(t),ie=t)}function we(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ee-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){At(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){At(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){At(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){At(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){At(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){At(`WebGLState:`,e)}}function F(){try{e.texStorage2D(...arguments)}catch(e){At(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){At(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){At(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){At(`WebGLState:`,e)}}function R(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function z(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new I(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:P,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ne,texImage3D:L,pixelStorei:Pe,getParameter:R,updateUBOMapping:B,uniformBlockBinding:Ie,texStorage2D:F,texStorage3D:Me,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Fe,viewport:z,reset:Le}}function Hi(e,t,n,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Re,f=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,v=new FinalizationRegistry(e=>g.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):Ne(`canvas`)}function x(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=b(n,a));let o=t?b(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ot:kt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);i.get(e).__ref=t,g.add(t),v.register(e,t,t)}function k(e){let t=i.get(e).__ref;t!==void 0&&(g.delete(t),v.unregister(t))}function A(e){ee(e.target)}function j(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,A),k(e),re(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function te(e){e.removeEventListener(`dispose`,j),k(e),ae(e)}function ne(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}g.clear(),p.clear()}function re(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&h.delete(n)}i.remove(e)}function ie(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=h.get(r);delete a[n.__cacheKey],s.memory.textures--}function ae(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ee(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let M=0;function oe(){M=0}function se(){return M}function ce(e){M=e}function le(){let e=M;return e>=a.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),M+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,r){let a=i.get(t);if(t.isVideoTexture&&R(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ce(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function fe(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,r):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r))}function pe(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Ce(a,t,r):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)}function me(t,r){let a=i.get(t);t.version>0&&a.__version!==t.version?we(a,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let he={[N]:e.REPEAT,[Ke]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ge={[Ft]:e.NEAREST,[_]:e.NEAREST_MIPMAP_NEAREST,[Se]:e.NEAREST_MIPMAP_LINEAR,[ht]:e.LINEAR,[ze]:e.LINEAR_MIPMAP_NEAREST,[wt]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&P(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ue(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Ce(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=ye(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=i.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=kt.getPrimaries(kt.workingColorSpace),r=s.colorSpace===``?null:kt.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=x(s.image,!1,a.maxTextureSize);t=Pe(s,t);let i=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=T(s.internalFormat,i,m,s.normalized,s.colorSpace,s.isVideoTexture);ve(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=D(s,t);if(s.isDepthTexture)h=E(s.format===r,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&xe(s,t,i,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let r=0,a=_.length;r<a;r++)if(g=_[r],s.format!==1023){if(i!==null){if(v){if(b){if(s.layerUpdates.size>0){let t=B(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,a,g.width,g.height,1,i,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,i,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,h,g.width,g.height,t.depth,0,g.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,i,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,r,h,g.width,g.height,t.depth,0,i,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],s.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data):i===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(s.layerUpdates.size>0){let r=B(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*r/t.data.BYTES_PER_ELEMENT,(a+1)*r/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,i,m,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,m,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,m,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let r=t.width,a=t.height;for(let t=0;t<w;t++)n.texImage2D(e.TEXTURE_2D,t,h,r,a,0,i,m,null),r>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Fe(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,i,m,g):n.texImage2D(e.TEXTURE_2D,t,h,i,m,g);s.generateMipmaps=!1}else if(v){if(y){let r=Fe(t);n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,i,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,i,m,t);S(s)&&s.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function we(t,s,c){if(s.image.length!==6)return;let l=ye(t,s),u=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=kt.getPrimaries(kt.workingColorSpace),i=s.colorSpace===``?null:kt.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(s.image[e],!0,a.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=Pe(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),y=T(s.internalFormat,_,v,s.normalized,s.colorSpace),b=s.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,k=D(s,g);ve(e.TEXTURE_CUBE_MAP,s);let A;if(s.isDepthTexture){if(y=E(s.format===r,s.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];s.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=s.mipmaps,b&&w){A.length>0&&k++;let t=Fe(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(s)&&s.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Te(t,r,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=T(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(l,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,I(r)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=T(a.internalFormat,s,l,a.normalized,a.colorSpace);L(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(t,r,a){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(r.depthTexture);s.__renderTarget=r;let l=o?r.depthTexture.image[0]:r.depthTexture.image;s.__webglTexture&&l.width===r.width&&l.height===r.height||(l.width=r.width,l.height=r.height,r.depthTexture.needsUpdate=!0),o?me(r.depthTexture,0):de(r.depthTexture,0);let u=s.__webglTexture,d=I(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)L(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)L(r)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Oe(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)De(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?De(r.__webglFramebuffer[0],t,0):De(r.__webglFramebuffer,t,0)}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Ee(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Ee(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(t,n,r){let a=i.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Oe(t)}function Ae(t){let r=t.texture,a=i.get(t),c=i.get(r);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=r.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&L(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=T(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=I(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)Te(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else Te(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(r)?C(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,o),Te(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),S(o)&&C(c)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,c.__webglTexture),ve(i,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Te(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else Te(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);S(r)?C(i):r.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Oe(t)}function je(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),C(t),n.unbindTexture()}}}let F=[];function Me(t){if(t.samples>0){if(L(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=r.length>1;if(d)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(F.length=0,F.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&F.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,F))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function I(e){return Math.min(a.maxSamples,e.samples)}function L(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function R(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):At(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=le,this.resetTextureUnits=oe,this.getTextureUnits=se,this.setTextureUnits=ce,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=ke,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=L,this.dispose=ne}function Ui(e,t){function n(n,r=``){let i,a=kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ki=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new v(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new me({vertexShader:Wi,fragmentShader:Gi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qi=class extends le{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new Ki,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new Re,E=null,D=null,O=new tt;O.viewport=new Dt;let k=new tt;k.viewport=new Dt;let A=[O,k],j=new pt,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new ct,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new ct,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new ct,S[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){i.removeEventListener(`select`,ne),i.removeEventListener(`selectstart`,ne),i.removeEventListener(`selectend`,ne),i.removeEventListener(`squeeze`,ne),i.removeEventListener(`squeezestart`,ne),i.removeEventListener(`squeezeend`,ne),i.removeEventListener(`end`,re),i.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),p=null,f=null,d=null,i=null,x=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(u){if(i=u,i!==null){if(b=e.getRenderTarget(),i.addEventListener(`select`,ne),i.addEventListener(`selectstart`,ne),i.addEventListener(`selectend`,ne),i.addEventListener(`squeeze`,ne),i.addEventListener(`squeezestart`,ne),i.addEventListener(`squeezeend`,ne),i.addEventListener(`end`,re),i.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;y.depth&&(s=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?r:nt,o=y.stencil?dt:Qe);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(c),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new _t(f.textureWidth,f.textureHeight,{format:C,type:He,depthTexture:new et(f.textureWidth,f.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new _t(p.framebufferWidth,p.framebufferHeight,{format:C,type:He,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),N.setContext(i),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(ee!==j.near||te!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,te=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let r=e.parent,a=j.cameras;ae(j,r);for(let e=0;e<a.length;e++)ae(a[e],r);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),M(e,j,r)};function M(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Te*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return _[e]};let oe=null;function se(t,r){if(u=r.getViewerPose(l||o),m=r,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let r=!1;t.length!==j.cameras.length&&(j.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(p!==null)a=p.getViewport(i);else{let t=d.getViewSubImage(f,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=A[n];o===void 0&&(o=new tt,o.layers.enable(n),o.viewport=new Dt,A[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),r===!0&&j.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new v,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,r,l||o)}oe&&oe(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),m=null}let N=new Gt;N.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Ji=new Je,Yi=new H;Yi.set(-1,0,0,0,1,0,0,0,1);function Xi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Lt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ji.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Yi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Zi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Qi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function ea(){return $i===null&&($i=new h(Qi,16,16,_e,Ce),$i.name=`DFG_LUT`,$i.minFilter=ht,$i.magFilter=ht,$i.wrapS=Ke,$i.wrapT=Ke,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var ta=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:h=He}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let _=h,v=new Set([ee,l,p]),b=new Set([He,Qe,Ct,dt,Pe,mt]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},w=null,T=null,E=[],D=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,A=!1,j=null,te=null,ne=null,re=null;this._outputColorSpace=y;let ie=0,ae=0,M=null,oe=-1,se=null,N=new Dt,ce=new Dt,le=null,ue=new I(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Dt(0,0,fe,pe),ye=new Dt(0,0,fe,pe),be=!1,xe=new Ht,Se=new o,we=!1,Te=!1,Ee=new Je,De=new U,Oe=new Dt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return M===null?me:1}let F=n;function Me(e,n){return t.getContext(e,n)}let Ne,L,R,Fe,z,B,Ie,Le,Re,ze,V,Be,Ve,Ue,Ge,Ke,Ye,Xe,H,Ze,$e,et,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,it,!1),t.addEventListener(`webglcontextrestored`,at,!1),t.addEventListener(`webglcontextcreationerror`,ot,!1),F===null){let t=`webgl2`;if(F=Me(t,e),F===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),At(`WebGLRenderer: `+e.message),e}function nt(){Ne=new xn(F),Ne.init(),$e=new Ui(F,Ne),L=new en(F,Ne,e,$e),R=new Vi(F,Ne),L.reversedDepthBuffer&&m&&R.buffers.depth.setReversed(!0),te=F.createFramebuffer(),ne=F.createFramebuffer(),re=F.createFramebuffer(),Fe=new wn(F),z=new xi,B=new Hi(F,Ne,R,z,L,$e,Fe),Ie=new bn(k),Le=new Kt(F),et=new Qt(F,Le),Re=new Sn(F,Le,Fe,et),ze=new En(F,Re,Le,et,Fe),Xe=new Tn(F,L,B),Ge=new tn(z),V=new bi(k,Ie,Ne,L,et,Ge),Be=new Xi(k,z),Ve=new Ti,Ue=new Mi(Ne),Ye=new Zt(k,Ie,R,ze,g,c),Ke=new Bi(k,ze,L),tt=new Zi(F,Fe,L,R),H=new $t(F,Ne,Fe),Ze=new Cn(F,Ne,Fe),Fe.programs=V.programs,k.capabilities=L,k.extensions=Ne,k.properties=z,k.renderLists=Ve,k.shadowMap=Ke,k.state=R,k.info=Fe}_!==1009&&(O=new On(_,t.width,t.height,s,r,i));let rt=new qi(k,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){rt.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)At(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}O.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),R.viewport(N.copy(_e).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),R.scissor(ce.copy(ye).multiplyScalar(je()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){R.setScissorTest(be=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=v.has(t)}if(e){let e=M.texture.type,t=b.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,F.clearBufferuiv(F.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,F.clearBufferiv(F.COLOR,0,S))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,it,!1),t.removeEventListener(`webglcontextrestored`,at,!1),t.removeEventListener(`webglcontextcreationerror`,ot,!1),Ye.dispose(),Ve.dispose(),Ue.dispose(),B.dispose(),z.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),et.dispose(),tt.dispose(),V.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,ht),rt.removeEventListener(`sessionend`,gt),vt.stop()};function it(e){e.preventDefault(),ve(`WebGLRenderer: Context Lost.`),A=!0}function at(){ve(`WebGLRenderer: Context Restored.`),A=!1;let e=Fe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;nt(),Fe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ot(e){At(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function st(e){let t=e.target;t.removeEventListener(`dispose`,st),ct(t)}function ct(e){lt(e),z.remove(e)}function lt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){V.releaseProgram(e)}),e.isShaderMaterial&&V.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;et.setup(i,r,s,n,c);let h,g=H;if(c!==null&&(h=Le.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*je()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*je()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),we===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),T=Ue.get(n),T.init(t),D.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),j!==null&&j.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,we=Ge.init(this.clippingPlanes,Te),we===!0&&Ge.setGlobalState(this.clippingPlanes,t),j!==null&&Ke.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),T=D.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function ht(){vt.stop()}function gt(){vt.start()}let vt=new Gt;vt.setAnimationLoop(pt),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){ft=e,rt.setAnimationLoop(e),e===null?vt.stop():vt.start()},rt.addEventListener(`sessionstart`,ht),rt.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){At(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=O!==null&&(M===null||n)&&O.begin(k,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,M),T=Ue.get(e,D.length),T.init(t),T.state.textureUnits=B.getTextureUnits(),D.push(T),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Ee,We,t.reversedDepth),Te=this.localClippingEnabled,we=Ge.init(this.clippingPlanes,Te),w=Ve.get(e,E.length),w.init(),E.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,k.sortObjects)}yt(e,t,0,k.sortObjects),w.finish(),j!==null&&j.updateLights(T.state.lightsArray),k.sortObjects===!0&&w.sort(he,ge),Ae=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ae&&Ye.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ge.beginShadows();let i=T.state.shadowsArray;if(Ke.render(i,e,t),we===!0&&Ge.endShadows(),(r&&O.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Ae&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(w,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Ae&&Ye.render(e),bt(w,e,t)}M!==null&&ae===0&&(B.updateMultisampleRenderTarget(M),B.updateRenderTargetMipmap(M)),r&&O.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),et.resetDefaultState(),oe=-1,se=null,D.pop(),D.length>0?(T=D[D.length-1],B.setTextureUnits(T.state.textureUnits),we===!0&&Ge.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ze.update(e),a=e.material;a.visible&&w.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&w.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),we===!0&&Ge.setGlobalState(k.clippingPlanes,n),r&&R.viewport(N.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new _t(1,1,{generateMipmaps:!0,type:e?Ce:He,minFilter:wt,samples:Math.max(4,L.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:kt.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(ue),de=k.getClearAlpha(),de<1&&k.setClearColor(16777215,.5),k.clear(),Ae&&Ye.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),we===!0&&Ge.setGlobalState(k.clippingPlanes,r),St(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(ue,de),d!==void 0&&(r.viewport=d),k.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=ke);let r=z.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=V.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=V.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,st),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=V.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=V.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Nt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=ke),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?k.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:kt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=T.state.lights;if(we===!0&&(Te===!0||e!==se)){let t=e===se&&r.id===oe;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):Ot(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),A=v.uniforms;if(R.useProgram(S.program)&&(w=!0,E=!0,D=!0),r.id!==oe&&(oe=r.id,E=!0),w||se!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,De.setFromMatrixPosition(e.matrixWorld)),L.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,B),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Xe.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=ea()),E){if(O.setValue(F,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&It(A,D),a&&r.fog===!0&&Be.refreshFogUniforms(A,a),Be.refreshMaterialUniforms(A,r,me,pe,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}Lr.upload(F,Mt(v),A,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lr.upload(F,Mt(v),A,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,S),tt.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,R.viewport(N),R.scissor(ce),R.setScissorTest(le),oe=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else N.copy(_e).multiplyScalar(me).floor(),ce.copy(ye).multiplyScalar(me).floor(),le=be;if(n!==0&&(r=te),R.bindFramebuffer(F.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(N),R.scissor(ce),R.setScissorTest(le),i){let r=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Rt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=L.textureFormatReadable(e.format),t.__typeReadable=L.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){At(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){At(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){At(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,$e.convert(c),$e.convert(l),a)}finally{let e=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,$e.convert(l),$e.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Pt(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=$e.convert(t.format),_=$e.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=F.TEXTURE_2D),R.activeTexture(F.TEXTURE0),R.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(F.UNPACK_ROW_LENGTH),b=R.getParameter(F.UNPACK_IMAGE_HEIGHT),x=R.getParameter(F.UNPACK_SKIP_PIXELS),S=R.getParameter(F.UNPACK_SKIP_ROWS),C=R.getParameter(F.UNPACK_SKIP_IMAGES);R.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(F.UNPACK_SKIP_PIXELS,l),R.pixelStorei(F.UNPACK_SKIP_ROWS,u),R.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(F.READ_FRAMEBUFFER,ne),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(F.UNPACK_ROW_LENGTH,y),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(F.UNPACK_SKIP_PIXELS,x),R.pixelStorei(F.UNPACK_SKIP_ROWS,S),R.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ie=0,ae=0,M=null,R.reset(),et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}},na=[`click`,`select`,`countdown`,`go`,`jump`,`trick`,`land`,`nice`,`tumble`,`bump`,`wall`,`pickup`,`boost`,`finish`,`happy`],ra=[`menu`,`race`],ia=.55,aa=.6,oa={count:`countdown`},sa={click:[[`square`,900,700,.05,.035]],select:[[`sine`,600,900,.09,.05]],countdown:[[`sine`,640,640,.12,.06]],go:[[`sine`,880,1320,.24,.06]],jump:[[`sine`,380,760,.14,.07]],trick:[[`triangle`,520,700,.09,.06],[`triangle`,700,940,.09,.06,.08],[`triangle`,940,1250,.12,.06,.16]],land:[[`triangle`,240,90,.13,.09]],nice:[[`sine`,660,880,.1,.06],[`sine`,880,1320,.16,.06,.09]],tumble:[[`sawtooth`,330,90,.4,.05],[`square`,180,70,.3,.025,.06]],bump:[[`square`,200,110,.1,.05]],wall:[[`square`,150,60,.16,.07]],pickup:[[`sine`,780,1170,.1,.055],[`sine`,1170,1560,.12,.055,.08]],boost:[[`triangle`,400,900,.3,.06]],finish:[[`sine`,740,740,.12,.06],[`sine`,880,880,.12,.06,.12],[`sine`,1110,1110,.3,.06,.24]],happy:[[`sine`,700,900,.08,.045],[`sine`,900,1100,.1,.045,.07]]};function ca(e){try{let t=typeof document<`u`?new URL(`./`,document.baseURI):null;return t?new URL(`assets/audio/`+e,t).href:`assets/audio/`+e}catch{return`assets/audio/`+e}}var la=class{constructor(){if(this.muted=!0,this.context=null,this.engineOscillator=null,this.engineGain=null,this.engineFilter=null,this.paused=!0,this.volume=.6,this.masterGain=null,this.nextNote=0,this.noteIndex=0,this.activated=!1,this.buffers=new Map,this.loading=null,this.warned=!1,this.voices=[],this.sfxGain=null,this.bgmGain=null,this.musicTrack=void 0,this.currentMusic=null,this.available=typeof window<`u`&&!!(window.AudioContext||window.webkitAudioContext),this.available&&typeof window.addEventListener==`function`){let e=()=>{this.activated=!0};for(let t of[`pointerdown`,`keydown`,`touchstart`])window.addEventListener(t,e,{capture:!0,passive:!0})}}async#e(){if(!this.available||!this.context&&!this.activated)return!1;if(!this.context){let e=window.AudioContext||window.webkitAudioContext;this.context=new e,this.masterGain=this.context.createGain(),this.masterGain.gain.value=this.volume,this.masterGain.connect(this.context.destination),this.sfxGain=this.context.createGain(),this.sfxGain.gain.value=1,this.sfxGain.connect(this.masterGain),this.bgmGain=this.context.createGain(),this.bgmGain.gain.value=ia,this.bgmGain.connect(this.masterGain),this.engineOscillator=this.context.createOscillator(),this.engineFilter=this.context.createBiquadFilter(),this.engineGain=this.context.createGain(),this.engineOscillator.type=`sawtooth`,this.engineFilter.type=`lowpass`,this.engineFilter.frequency.value=520,this.engineGain.gain.value=0,this.engineOscillator.connect(this.engineFilter).connect(this.engineGain).connect(this.masterGain),this.engineOscillator.start()}return this.context.state===`suspended`&&await this.context.resume(),this.#r(),this.#i(),!0}#t(e){this.warned||(this.warned=!0,console.warn(`[audio] some audio files could not be loaded; using built-in sounds`+(e?` (`+e+`)`:``)))}async#n(e,t){if(this.buffers.has(e))return this.buffers.get(e);try{let n=await fetch(ca(t));if(!n.ok)throw Error(`HTTP `+n.status);let r=await this.context.decodeAudioData(await n.arrayBuffer());return this.buffers.set(e,r),r}catch{return this.#t(t),this.buffers.set(e,null),null}}#r(){return this.loading??=Promise.all(na.map(e=>this.#n(e,`sfx/`+e+`.mp3`))),this.loading}music(e){this.musicTrack=ra.includes(e)?e:null,this.#i()}#i(){if(!this.context||!this.bgmGain||this.musicTrack===void 0)return;let e=this.musicTrack;if((this.currentMusic?.track??null)===e)return;if(e===null){this.#a();return}let t=this.buffers.get(`bgm:`+e);t?this.#o(e,t):t===null?this.#a():this.#n(`bgm:`+e,`bgm/`+e+`.mp3`).then(()=>{this.musicTrack===e&&this.#i()})}#a(){let e=this.currentMusic;if(this.currentMusic=null,!e)return;let t=this.context.currentTime;e.gain.gain.cancelScheduledValues(t),e.gain.gain.setValueAtTime(e.gain.gain.value,t),e.gain.gain.linearRampToValueAtTime(0,t+aa);try{e.source.stop(t+aa+.05)}catch{}}#o(e,t){this.#a();let n=this.context.currentTime,r=this.context.createBufferSource(),i=this.context.createGain();r.buffer=t,r.loop=!0,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(1,n+aa),r.connect(i).connect(this.bgmGain),r.onended=()=>{try{r.disconnect(),i.disconnect()}catch{}},r.start(n),this.currentMusic={track:e,source:r,gain:i}}async play(e){let t=oa[e]??e;if(this.muted||!this.available||!na.includes(t)||!await this.#e())return;let n=this.buffers.get(t);if(!n){this.#f(t);return}let r=this.context,i=r.currentTime;if(this.sfxLast??={},i-(this.sfxLast[t]??-1)<.05)return;for(this.sfxLast[t]=i;this.voices.length>=8;){let e=this.voices.shift();try{e.stop()}catch{}}let a=r.createBufferSource();a.buffer=n,a.connect(this.sfxGain),a.onended=()=>{let e=this.voices.indexOf(a);e>=0&&this.voices.splice(e,1);try{a.disconnect()}catch{}},this.voices.push(a),a.start(i)}async setMuted(e){this.muted=!!e,this.muted||await this.#e(),this.#s(),this.#d()}async toggle(){await this.setMuted(!this.muted)}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.#s()}#s(){if(!this.masterGain)return;let e=this.context.currentTime,t=this.muted?0:this.volume;this.masterGain.gain.cancelScheduledValues(e),this.context.state===`running`?this.masterGain.gain.setTargetAtTime(t,e,.025):this.masterGain.gain.setValueAtTime(t,e)}setPaused(e){this.paused=!!e,this.#d(),!this.paused&&!this.muted&&this.context?.state===`suspended`&&this.context.resume()}setEngine(e=0,t=!1){if(!this.context||!this.engineOscillator)return;let n=this.context.currentTime;this.engineOscillator.frequency.setTargetAtTime(72+Math.max(0,e)*14+(t?65:0),n,.06),this.engineFilter&&this.engineFilter.frequency.setTargetAtTime(260+Math.max(0,e)*38,n,.08),!this.muted&&!this.paused&&this.#c()&&this.#l(n)}#c(){return this.musicTrack===void 0||this.musicTrack!==null&&this.buffers.get(`bgm:`+this.musicTrack)===null}#l(e){let t=[76,79,83,79,74,79,81,79,72,76,79,76,71,74,79,74,69,72,76,72,72,76,81,76,71,74,79,74,74,77,83,79],n=[48,48,45,45,41,41,43,43];for(this.nextNote<e-.1&&(this.nextNote=e+.02);this.nextNote<e+.18;){let e=this.noteIndex++;this.#u(t[e%t.length],this.nextNote,.17,.018,`triangle`),e%4==0&&this.#u(n[Math.floor(e/4)%n.length],this.nextNote,.7,.012,`sine`),this.nextNote+=60/112/2}}#u(e,t,n,r,i){let a=this.context.createOscillator(),o=this.context.createGain();a.type=i,a.frequency.value=440*2**((e-69)/12),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(r,t+.012),o.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o).connect(this.masterGain),a.start(t),a.stop(t+n+.02),a.onended=()=>{a.disconnect(),o.disconnect()}}#d(){if(!this.context||!this.engineGain)return;let e=this.muted||this.paused?0:.025;this.engineGain.gain.setTargetAtTime(e,this.context.currentTime,.08)}async cue(e){await this.play(e)}#f(e){let t=this.context,n=t.currentTime;if(this.sfxLast??={},n-(this.sfxLast[e]??-1)<.08)return;this.sfxLast[e]=n;let r=n;for(let[n,i,a,o,s,c=0]of sa[e]){let e=r+c,l=t.createOscillator(),u=t.createGain();l.type=n,l.frequency.setValueAtTime(i,e),l.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+o),u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(s,e+.012),u.gain.exponentialRampToValueAtTime(1e-4,e+o),l.connect(u).connect(this.masterGain),l.start(e),l.stop(e+o+.02),l.onended=()=>{l.disconnect(),u.disconnect()}}}async stop(){this.context?.state===`running`&&await this.context.suspend()}};function ua(e){return{forward:{x:-Math.sin(e),y:0,z:-Math.cos(e)},right:{x:Math.cos(e),y:0,z:-Math.sin(e)}}}var da=.45,K=Object.freeze({visualScale:da,maxSpeed:4.2,boostSpeed:5.6,aiCatchupMax:5,reverseSpeed:1.3,accelerationBase:5,accelerationTaper:.45,coastDeceleration:1.8,brakeDeceleration:8,steerAttack:.1,steerRelease:.08,steerHoldMin:.35,steerHoldSeconds:.35,yawRateLow:1.5,yawRateHigh:1.1,yawRateBoost:1,yawLowSpeed:1.4,yawFullSpeed:.4,turnSpeedFloor:.9,skin:9e-4,halfWidth:.07875,halfHeight:.027,halfLength:.1215,centerHeight:.036,contactCorrection:.027}),q=(e,t,n)=>Math.max(t,Math.min(n,e)),fa=(e,t=0)=>Number.isFinite(e)?e:t,pa=(e,t,n)=>e<t?Math.min(t,e+n):Math.max(t,e-n),ma=e=>Math.atan2(Math.sin(e),Math.cos(e)),ha=e=>q(fa(e),0,.1);function ga(e=0){return{yaw:ma(fa(e)),speed:0,steer:0,heldDirection:0,heldSeconds:0,stopSeconds:0,yawRate:0}}function _a(e){if(e===void 0)return 1;let t=q((Number.isNaN(e)?0:e)/K.steerHoldSeconds,0,1);return t>=1?1:K.steerHoldMin+(1-K.steerHoldMin)*t*t*(3-2*t)}function va(e=0,t={}){if(typeof t==`boolean`?t:t.boost)return K.yawRateBoost;let n=q((Math.abs(fa(typeof t==`object`?t.speed:void 0,fa(e)))-K.yawLowSpeed)/(K.maxSpeed-K.yawLowSpeed),0,1);return K.yawRateLow+(K.yawRateHigh-K.yawRateLow)*n}function ya(e){return q(Math.abs(fa(e))/K.yawFullSpeed,0,1)}function ba(e,t={},n,{boostActive:r=!1,speedLimit:i,previewSpeed:a=1/0,aiCatchup:o=!1}={}){let s={...ga(e?.yaw),...e};for(let e of[`yaw`,`speed`,`steer`,`heldDirection`,`heldSeconds`,`stopSeconds`,`yawRate`])s[e]=fa(s[e]);let c=ha(n);if(!c)return{state:s,delta:[0,0,0]};let l=q(fa(t.throttle),0,1),u=q(fa(t.brake),0,1),d=q(fa(t.steer),-1,1),f=Math.abs(d)>.025?Math.sign(d):0;s.heldSeconds=f&&f===s.heldDirection?s.heldSeconds+c:f?c:0,s.heldDirection=f;let p=o?d:d*_a(s.heldSeconds),m=!f||Math.sign(s.steer)===f&&Math.abs(p)<Math.abs(s.steer);s.steer=pa(s.steer,p,c/(m?K.steerRelease:K.steerAttack));let h=r?K.boostSpeed:o?Math.max(K.maxSpeed,Math.min(K.aiCatchupMax,fa(i,K.maxSpeed))):K.maxSpeed,g=q(fa(i,h),0,h),_=Math.abs(s.steer);g=Math.min(g,h*(1-(1-K.turnSpeedFloor)*_)),Number.isFinite(a)&&(g=Math.min(g,Math.max(0,a)));let v=s.speed;u>0&&l===0?s.speed>0?(s.speed=Math.max(0,s.speed-K.brakeDeceleration*u*c),s.stopSeconds=0):(s.stopSeconds+=c,s.stopSeconds>=.1&&(s.speed=Math.max(-K.reverseSpeed,s.speed-K.accelerationBase*.55*u*c))):l>0?(s.stopSeconds=0,s.speed=s.speed<0?Math.min(0,s.speed+K.brakeDeceleration*l*c):s.speed<g?Math.min(g,s.speed+K.accelerationBase*(1-K.accelerationTaper*s.speed/K.maxSpeed)*l*c):s.speed):(s.stopSeconds=0,s.speed=pa(s.speed,0,K.coastDeceleration*c)),s.speed>g&&(s.speed=Math.max(g,s.speed-K.brakeDeceleration*c)),s.speed=q(s.speed,-K.reverseSpeed,h);let y=(v+s.speed)*.5;s.yawRate=s.steer*va(y,{boost:r})*ya(y)*Math.sign(y);let b=s.yaw;s.yaw=ma(b+s.yawRate*c);let{forward:x}=ua(b+s.yawRate*c*.5);return{state:s,delta:[x.x*y*c,0,x.z*y*c]}}function xa(e,t,n=0){let r=e.points.length,i=e.raceTrack?.laneWidths,a=e.halfWidth,o=e=>Number.isFinite(i?.[e])&&i[e]>0?i[e]*.5:a,s=(t%r+r)%r,c=q(fa(n),0,1);return o(s)+(o((s+1)%r)-o(s))*c}function Sa(e,t,n,r){let i=t.segmentIndex,a=t.fraction,o=Math.max(0,fa(r)),s=xa(e,i,a);for(let t=0;t<e.points.length&&o>0;t+=1){let t=n.segmentLengths[i],r=Math.min(o,t*(1-a));if(a=Math.min(1,a+r/Math.max(1e-9,t)),s=Math.min(s,xa(e,i,a)),o-=r,a<1)break;i=(i+1)%e.points.length,a=0}return s}function Ca(e,t,n,{behind:r=1.1,ahead:i=2.4}={}){if(!e?.points?.length||!t?.metrics)return null;let a=e.points,o=a.length,s=((t.nextGateIndex-1)%o+o)%o,c=[s],l=0;for(let e=1;e<o&&l<r;e+=1){let n=(s-e+o)%o;l+=t.metrics.segmentLengths[n],l<=r+1e-7&&c.push(n)}l=t.metrics.segmentLengths[s];for(let e=1;e<o&&l<i;e+=1){let n=(s+e)%o;c.push(n),l+=t.metrics.segmentLengths[n]}let u=null;for(let t of c){let r=a[t],i=a[(t+1)%o],s=i[0]-r[0],c=i[2]-r[2],l=s*s+c*c,d=l>1e-9?q(((n[0]-r[0])*s+(n[2]-r[2])*c)/l,0,1):0,f=[r[0]+s*d,r[1]+(i[1]-r[1])*d,r[2]+c*d],p=n[0]-f[0],m=n[2]-f[2],h=Math.hypot(p,m);if(u&&h>=u.distance)continue;let g=Math.sqrt(l)||1,_=[s/g,0,c/g],v=[-_[2],0,_[0]];u={segmentIndex:t,fraction:d,position:f,tangent:_,right:v,distance:h,halfWidth:xa(e,t,d),lateral:p*v[0]+m*v[2]}}return u}function wa(e,t,n,r=4){let i=[...e],a=t.map(e=>fa(e)),o=[];for(let e=0;e<r&&Math.hypot(...a)>1e-8;e+=1){let e=n(i,a);if(!e||!Number.isFinite(e.time_of_impact)){for(let e=0;e<3;e+=1)i[e]+=a[e];break}o.push(e);let t=q(e.time_of_impact-1e-5,0,1);for(let e=0;e<3;e+=1)i[e]+=a[e]*t,a[e]*=1-t;let r=e.normal1,s=[fa(r?.x),fa(r?.y),fa(r?.z)],c=Math.hypot(...s);if(c<1e-8)break;for(let e=0;e<3;e+=1)s[e]/=c;let l=a.reduce((e,t,n)=>e+t*s[n],0);if(l<0)for(let e=0;e<3;e+=1)a[e]-=s[e]*l;if(t<1e-5)for(let e=0;e<3;e+=1)i[e]+=s[e]*1e-5}return{position:i,displacement:i.map((t,n)=>t-e[n]),hits:o}}function Ta(e,t){if(Math.abs(e.position[1]-t.position[1])>K.halfHeight*2)return null;let n=[t.position[0]-e.position[0],t.position[2]-e.position[2]],r=ua(e.yaw),i=ua(t.yaw),a=e=>[[e.right.x,e.right.z],[e.forward.x,e.forward.z]],o=a(r),s=a(i),c=(e,t)=>e[0]*t[0]+e[1]*t[1],l=1/0,u=null;for(let e of[...o,...s]){let t=t=>K.halfWidth*Math.abs(c(t[0],e))+K.halfLength*Math.abs(c(t[1],e)),r=c(n,e),i=t(o)+t(s)+K.skin-Math.abs(r);if(i<=0)return null;if(i<l){l=i;let t=r<0?-1:1;u=[e[0]*t,0,e[1]*t]}}return{depth:l,normal:u}}var Ea=140*Math.PI/180,Da=.14,Oa=.1,ka=.08,Aa=e=>Math.atan2(Math.sin(e),Math.cos(e)),ja={uOccCam:{value:new U},uOccCar:{value:new U},uOccOn:{value:0}},Ma=.2;function Na(e){if(!e||e.userData.occlusionFade)return e;e.userData.occlusionFade=!0;let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,ja),n.vertexShader=`varying vec3 vOccWorld;
${n.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
  vec4 occW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    occW = instanceMatrix * occW;
  #endif
  vOccWorld = (modelMatrix * occW).xyz;`)}`,n.fragmentShader=`uniform vec3 uOccCam;
uniform vec3 uOccCar;
uniform float uOccOn;
varying vec3 vOccWorld;
${n.fragmentShader.replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  if (uOccOn > 0.5) {
    vec3 occAB = uOccCar - uOccCam;
    float occT = clamp(dot(vOccWorld - uOccCam, occAB) / max(dot(occAB, occAB), 1e-6), 0.0, 1.0);
    float occD = length(vOccWorld - (uOccCam + occAB * occT));
    if (occD < ${Ma.toFixed(2)} && occT < 0.97 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y) * 2.0, 4.0) > 0.5) discard;
  }`)}`},e.customProgramCacheKey=()=>`occlusion-fade`,e.needsUpdate=!0,e}var Pa=class{constructor(e){this.camera=e,this.lookYaw=0,this.lookPitch=0,this.lookIdleSeconds=0,this.collisionProbe=null,this.goal=new U,this.lookTarget=new U,this._distance=null,this._snap=!0,this._vehicle=null,this._poseVersion=null,this._mode=null,this._fade=1,this._followYaw=0,this._yawVelocity=0,this._height=0,this._lift=0,this.camera.fov=62,this.camera.updateProjectionMatrix()}setCollisionProbe(e){this.collisionProbe=e}resetLook(){this.lookYaw=0,this.lookPitch=0,this.lookIdleSeconds=0,this._snap=!0}snap(){this._snap=!0}snapBehind(e,t=`race`){this.resetLook(),this.update(e,{mode:t===`countdown`?`countdown`:`race`,dt:1/60})}update(e,{mode:t=`race`,lookDelta:n={x:0,y:0},dt:r=1/60}={}){let i=ha(r),a=this._vehicle!==e,o=this._poseVersion!==e.poseVersion,s=this._snap||a||o||this._mode!==t;a&&this._vehicle?.setCameraFade?.(1),this._vehicle=e,this._poseVersion=e.poseVersion,this._mode=t;let c=e.root.position,l=e.getYaw();if(s)this._followYaw=l,this._yawVelocity=0,this._height=c.y,this._lift=0;else{let e=this._followYaw+Aa(l-this._followYaw),t=this._followYaw-e,n=1/Da,r=Math.exp(-7.142857142857142*i),a=this._yawVelocity+n*t;this._followYaw=e+(t+a*i)*r,this._yawVelocity=(this._yawVelocity-n*a*i)*r,this._height+=(c.y-this._height)*(1-Math.exp(-i/Oa))}let u=t===`race`||t===`countdown`;if(u){let r=t===`race`?n:{x:0,y:0},a=Number.isFinite(r.x)?r.x:0,o=Number.isFinite(r.y)?r.y:0;a||o?(this.lookYaw=lt.clamp(this.lookYaw-a*.0025,-Ea,Ea),this.lookPitch=lt.clamp(this.lookPitch-o*.0022,-.18,.3),this.lookIdleSeconds=0):(this.lookIdleSeconds+=i,this.lookIdleSeconds>.65&&(this.lookYaw=lt.damp(this.lookYaw,0,4,i),this.lookPitch=lt.damp(this.lookPitch,0,4,i)));let s=ua(this._followYaw+this.lookYaw),l=new U(s.forward.x,0,s.forward.z),u=e.getHorizontalSpeed?.()??e.speedMps??0,d=.95+.18*lt.clamp(Math.abs(u)/K.maxSpeed,0,1);this.lookTarget.copy(c).addScaledVector(l,.9),this.lookTarget.y=this._height+.07+this.lookPitch*.55,this.goal.copy(c).addScaledVector(l,-d),this.goal.y=this._height+.42-this.lookPitch*.45+this._lift}else{let e=ua(l),t=new U(e.forward.x,0,e.forward.z),n=new U(e.right.x,0,e.right.z);this.lookTarget.copy(c),this.lookTarget.y+=.09;let r=.18/(1.1*Math.tan(lt.degToRad(31))),i=.055,a=Math.sqrt(r*r-i*i);this.goal.copy(c).addScaledVector(t,a*Math.cos(.18)).addScaledVector(n,a*Math.sin(.18)),this.goal.y+=.145}let d=this.goal.clone().sub(this.lookTarget),f=d.length(),p=d.clone().normalize(),m=f;if(!u&&this.collisionProbe&&f>.01){let e=new U().crossVectors(p,new U(0,1,0)).normalize(),t=new U().crossVectors(e,p).normalize();for(let n of[new U,e.clone().multiplyScalar(.03),e.clone().multiplyScalar(-.03),t.clone().multiplyScalar(.03),t.clone().multiplyScalar(-.03)]){let e=this.lookTarget.clone().add(n),t=this.collisionProbe(e,p,f);Number.isFinite(t)&&(m=Math.min(m,Math.max(.18,t-.015)))}}this._lift=s?0:this._lift+(0-this._lift)*(1-Math.exp(-i/ka)),this._distance=s||this._distance===null?m:lt.damp(this._distance,m,m<this._distance?32:5,i),this._distance=Math.min(this._distance,m),this.goal.copy(this.lookTarget).addScaledVector(p,this._distance),this.camera.position.copy(this.goal),this.camera.up.set(0,1,0),this.camera.lookAt(this.lookTarget);let h=62+(t===`race`&&e.boostActive?7:0),g=s?h:lt.damp(this.camera.fov,h,7,i);Math.abs(g-this.camera.fov)>.001&&(this.camera.fov=g,this.camera.updateProjectionMatrix()),this.camera.position.distanceTo(c),ja.uOccCam.value.copy(this.camera.position),ja.uOccCar.value.set(c.x,c.y+.08,c.z),ja.uOccOn.value=+!!u,this._fade=s?1:lt.damp(this._fade,1,15,i),e.setCameraFade?.(this._fade>.999?1:this._fade),this._snap=!1}};function Fa(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new V;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ia(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ia(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ia(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Et(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function La(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Ra=e({GLTFLoader:()=>za}),za=class extends Ve{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Ga(e)}),this.register(function(e){return new Ka(e)}),this.register(function(e){return new qa(e)}),this.register(function(e){return new no(e)}),this.register(function(e){return new ro(e)}),this.register(function(e){return new io(e)}),this.register(function(e){return new Ya(e)}),this.register(function(e){return new Xa(e)}),this.register(function(e){return new Za(e)}),this.register(function(e){return new Qa(e)}),this.register(function(e){return new Wa(e)}),this.register(function(e){return new $a(e)}),this.register(function(e){return new Ja(e)}),this.register(function(e){return new to(e)}),this.register(function(e){return new eo(e)}),this.register(function(e){return new Ha(e)}),this.register(function(e){return new ao(e,J.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ao(e,J.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new oo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ge.extractUrlBase(e);a=Ge.resolveURL(t,this.path)}else a=Ge.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new E(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===so){try{a[J.KHR_BINARY_GLTF]=new uo(e)}catch(e){r&&r(e);return}i=JSON.parse(a[J.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Lo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case J.KHR_MATERIALS_UNLIT:a[t]=new Ua;break;case J.KHR_DRACO_MESH_COMPRESSION:a[t]=new fo(i,this.dracoLoader);break;case J.KHR_TEXTURE_TRANSFORM:a[t]=new po;break;case J.KHR_MESH_QUANTIZATION:a[t]=new mo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Ba(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Va(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var J={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ha=class{constructor(e){this.parser=e,this.name=J.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new I(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ot);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ie(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ue(s),o.distance=c;break;case`spot`:o=new j(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),ko(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ua=class{constructor(){this.name=J.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let r=[];e.color=new I(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ot),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,y))}return Promise.all(r)}},Wa=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ga=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(e,e)}return Promise.all(r)}},Ka=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},qa=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ja=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Ya=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SHEEN}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new I(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ot)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,y)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Xa=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Za=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_VOLUME}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new I().setRGB(i[0],i[1],i[2],ot),Promise.all(r)}},Qa=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IOR}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$a=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new I().setRGB(i[0],i[1],i[2],ot),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,y)),Promise.all(r)}},eo=class{constructor(e){this.parser=e,this.name=J.EXT_MATERIALS_BUMP}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},to=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Va(this.parser,e,this.name)===null?null:Rt}extendMaterialParams(e,t){let n=Va(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},no=class{constructor(e){this.parser=e,this.name=J.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ro=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},io=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ao=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},oo=class{constructor(e){this.name=J.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==vo.TRIANGLES&&e.mode!==vo.TRIANGLE_STRIP&&e.mode!==vo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Je,n=new U,a=new he,s=new U(1,1,1),c=new yt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new A(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new V,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new A(t.array,t.itemSize,t.normalized))}ce.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},so=`glTF`,co=12,lo={JSON:1313821514,BIN:5130562},uo=class{constructor(e){this.name=J.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==so)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-co,i=new DataView(e,co),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===lo.JSON){let r=new Uint8Array(e,co+a,t);this.content=n.decode(r)}else if(r===lo.BIN){let n=co+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},fo=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=J.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Co[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Co[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=yo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ot,n)})})}},po=class{constructor(){this.name=J.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},mo=class{constructor(){this.name=J.KHR_MESH_QUANTIZATION}},ho=class extends F{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},go=new he,_o=class extends ho{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return go.fromArray(i).normalize().toArray(i),i}},vo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bo={9728:Ft,9729:ht,9984:_,9985:ze,9986:Se,9987:wt},xo={33071:Ke,33648:d,10497:N},So={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Co={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},wo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},To={CUBICSPLINE:void 0,LINEAR:t,STEP:de},Eo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Do(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ye({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Oo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function ko(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Ao(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function jo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Mo(e){let t,n=e.extensions&&e.extensions[J.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+No(n.attributes):e.indices+`:`+No(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+No(e.targets[n]);return t}function No(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Po(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Fo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Io=new Je,Lo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ba,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new k(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new x(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new E(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Oo(i,a,r),ko(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[J.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ge.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=So[r.type],t=yo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Et(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=So[r.type],o=yo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ae(f,u/s),t.cache.add(n,c)),p=new Oe(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Et(f,a,d);if(r.sparse!==void 0){let t=So.SCALAR,n=yo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Et(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=bo[n.magFilter]||1006,t.minFilter=bo[n.minFilter]||1008,t.wrapS=xo[n.wrapS]||1e3,t.wrapT=xo[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new bt(e);t.needsUpdate=!0,n(t)}),t.load(Ge.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),ko(e,a),e.userData.mimeType=a.mimeType||Fo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[J.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[J.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[J.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new O,vt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xt,vt.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ye}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[J.KHR_MATERIALS_UNLIT]){let e=r[J.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new I(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ot),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,y)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Eo.OPAQUE;if(l===Eo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Eo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Re(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==jt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==jt){let e=i.emissiveFactor;o.emissive=new I().setRGB(e[0],e[1],e[2],ot)}return i.emissiveTexture!==void 0&&a!==jt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,y)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),ko(n,i),t.associations.set(n,{materials:e}),i.extensions&&Oo(r,n,i),n})}createUniqueName(e){let t=re.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[J.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return zo(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Mo(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[J.KHR_DRACO_MESH_COMPRESSION]?i(o):zo(new V,o,t),o.mode===vo.TRIANGLE_STRIP?e=e.then(e=>La(e,1)):o.mode===vo.TRIANGLE_FAN&&(e=e.then(e=>La(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Do(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===vo.TRIANGLES||u.mode===vo.TRIANGLE_STRIP||u.mode===vo.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new we(l,f):new L(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===vo.LINES)d=new Fe(l,f);else if(u.mode===vo.LINE_STRIP)d=new ft(l,f);else if(u.mode===vo.LINE_LOOP)d=new $e(l,f);else if(u.mode===vo.POINTS)d=new b(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&jo(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),ko(d,i),u.extensions&&Oo(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Oo(r,c[0],i),c[0];let l=new w;i.extensions&&Oo(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new tt(lt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new a(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ko(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Je;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new T(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ze(i,void 0,l);return ko(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Io)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new St:t.length>1?new w:t.length===1?t[0]:new ce,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),ko(o,i),i.extensions&&Oo(n,o,i),i.matrix!==void 0){let e=new Je;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new w;n.name&&(i.name=r.createUniqueName(n.name)),ko(i,n),n.extensions&&Oo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ut(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof vt||e instanceof bt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,n,r,i,a){let o=[],s=e.name?e.name:e.uuid,c=[];function l(e){e.morphTargetInfluences&&c.push(e.name?e.name:e.uuid)}wo[a.path]===wo.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(s);let u;switch(wo[a.path]){case wo.weights:u=m;break;case wo.rotation:u=Wt;break;case wo.translation:case wo.scale:u=Be;break;default:switch(r.itemSize){case 1:u=m;break;default:u=Be}}let d=i.interpolation===void 0?t:To[i.interpolation],f=this._getArrayFromAccessor(r);for(let e=0,t=c.length;e<t;e++){let t=new u(c[e]+`.`+wo[a.path],n.array,f,d);i.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(t),o.push(t)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Po(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Wt?_o:ho)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ro(e,t,n){let r=t.attributes,i=new Le;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=Po(yo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Po(yo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new De;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function zo(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Co[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return kt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),ko(e,t),Ro(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Ao(e,t.targets,n)})}var Bo=new WeakMap,Vo=new URL(new URL(`draco_decoder-C32yEggz.wasm`,import.meta.url).href,``+import.meta.url).toString(),Ho=new URL(new URL(`draco_wasm_wrapper-DxJM36Ib.js`,import.meta.url).href,``+import.meta.url).toString(),Uo=new URL(new URL(`draco_decoder-fzg4nYZr.js`,import.meta.url).href,``+import.meta.url).toString();new URL(new URL(`draco_wasm_wrapper-fZCQGLGb.js`,import.meta.url).href,``+import.meta.url).toString(),new URL(new URL(`draco_decoder-Z1_iN-Ht.wasm`,import.meta.url).href,``+import.meta.url).toString();var Wo=class extends Ve{constructor(e){super(e),this.decoderPaths={js:Ho,wasm:Vo,dep_js:Uo},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Ge.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=Ge.resolveURL(`draco_decoder.wasm`,e),t.dep_js=Ge.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new E(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,y,n).catch(n)}decodeDracoFile(e,t,n,r,i=ot,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Bo.has(e)){let t=Bo.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),Bo.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new V;e.index&&t.setIndex(new Et(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;if(a===o)c=new Et(i,a);else{let e=new Ae(i,o);c=new Oe(e,a,0)}r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new I;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),kt.colorSpaceToWorking(n,y),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new E(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=Go.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function Go(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,a){let o=a.attributeIDs,s=a.attributeTypes,c,l,u=t.GetEncodedGeometryType(n);if(u===e.TRIANGULAR_MESH)c=new e.Mesh,l=t.DecodeArrayToMesh(n,n.byteLength,c);else if(u===e.POINT_CLOUD)c=new e.PointCloud,l=t.DecodeArrayToPointCloud(n,n.byteLength,c);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!l.ok()||c.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+l.error_msg());let d={index:null,attributes:[]};for(let n in o){let r=self[s[n]],l,u;if(a.useUniqueIDs)u=o[n],l=t.GetAttributeByUniqueId(c,u);else{if(u=t.GetAttributeId(c,e[o[n]]),u===-1)continue;l=t.GetAttribute(c,u)}let f=i(e,t,c,n,r,l);n===`color`&&(f.vertexColorSpace=a.vertexColorSpace),d.attributes.push(f)}return u===e.TRIANGULAR_MESH&&(d.index=r(e,t,c)),e.destroy(c),d}function r(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}function i(e,t,n,r,i,o){let s=n.num_points(),c=o.num_components(),l=a(e,i),u=c*i.BYTES_PER_ELEMENT,d=Math.ceil(u/4)*4,f=d/i.BYTES_PER_ELEMENT,p=s*u,m=s*d,h=e._malloc(p);t.GetAttributeDataArrayForAllPoints(n,o,l,p,h);let g=new i(e.HEAPF32.buffer,h,p/i.BYTES_PER_ELEMENT),_;if(u===d)_=g.slice();else{_=new i(m/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<s;t++){for(let n=0;n<c;n++)_[e+n]=g[t*c+n];e+=f}}return e._free(h),{name:r,count:s,itemSize:c,array:_,stride:f}}function a(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}}var Ko=class extends f{constructor(e){super(e),this.type=Ce}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=se.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=se.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=se.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=se.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case pe:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=pe;break;case Ce:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=Ce;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:ot,minFilter:ht,magFilter:ht,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},qo=new U;function Jo(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;qo.copy(t),qo[r]=0,qo.normalize();let l=.5*o/(o+s),u=1-qo.angleTo(e)/c;return Math.sign(qo[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Yo=class e extends at{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Jo(m,c,`z`,`y`,i,n),f[a+1]=1-Jo(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Jo(m,c,`z`,`y`,i,n),f[a+1]=1-Jo(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Jo(m,c,`x`,`z`,i,e),f[a+1]=Jo(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Jo(m,c,`x`,`z`,i,e),f[a+1]=1-Jo(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Jo(m,c,`x`,`y`,i,e),f[a+1]=1-Jo(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Jo(m,c,`x`,`y`,i,e),f[a+1]=1-Jo(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Xo=null;function Zo(e){Xo=e}var Qo=(e=0,t=0,n=0)=>new U(e,t,n),$o=[`croissant`,`macaron`,`baguette`,`coffee`],es={croissant:[0,.5],macaron:[.5,.5],baguette:[0,0],coffee:[.5,0]},ts={croissant:15311691,macaron:14900887,baguette:14922859,coffee:16050127},ns=lt.clamp;function rs(e,t){let n=e.attributes.uv,[r,i]=es[t],a=.003;for(let e=0;e<n.count;e++)n.setXY(e,r+a+n.getX(e)*(.5-2*a),i+a+n.getY(e)*(.5-2*a));return e}function is(e,t,{segments:n=64,radial:r=12,axis:i=Qo(0,0,1),depth:a=1}={}){let o=[],s=[],c=[];for(let l=0;l<=n;l++){let u=l/n,d=e.getPoint(u),f=e.getTangent(u).normalize(),p=i.clone().cross(f).normalize(),m=f.clone().cross(p).normalize(),h=t(u);for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=d.clone().addScaledVector(p,Math.cos(t)*h).addScaledVector(m,Math.sin(t)*h*a);if(o.push(i.x,i.y,i.z),s.push(u,e/r),l<n&&e<r){let t=l*(r+1)+e;c.push(t,t+1,t+r+1,t+1,t+r+2,t+r+1)}}}for(let t of[0,1]){let i=e.getPoint(t),a=o.length/3,l=t*n*(r+1);o.push(i.x,i.y,i.z),s.push(t,.5);for(let e=0;e<r;e++)t?c.push(a,l+e,l+e+1):c.push(a,l+e+1,l+e)}let l=new V;return l.setAttribute(`position`,new te(o,3)),l.setAttribute(`uv`,new te(s,2)),l.setIndex(c),l.computeVertexNormals(),l}function as(e,t=!1){return new Ye(e.map(e=>Qo(...e)),t,`centripetal`)}function os(e,t,n,r=.008){return new Yo(e,t,n,2,Math.min(r,e/3,t/3,n/3))}function ss(e,t,n){return new S(1,24,16).scale(e,t,n)}var cs={normal:{ex:1,ey:1,er:0,by:0,br:0,spin:0,mouth:`smile`},happy:{ex:1.05,ey:.38,er:0,by:.004,br:-.1,spin:0,mouth:`grin`},surprised:{ex:1.25,ey:1.45,er:0,by:.01,br:0,spin:0,mouth:`o`},dizzy:{ex:1.12,ey:1.12,er:0,by:.001,br:-.22,spin:14,mouth:`wavy`},determined:{ex:1,ey:.68,er:.2,by:-.002,br:.4,spin:0,mouth:`flat`},sad:{ex:1,ey:.82,er:-.2,by:.003,br:-.34,spin:0,mouth:`frown`}},ls={tumble:5,finish:4,trick:3,jump:2,"landing-nice":1,bump:1,obstacle:1,pickup:1,overtake:1,overtaken:1,select:1,poke0:1,poke1:1,poke2:1,wave:0},us=Math.PI*2,ds=.225,fs=.2,ps=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),ms=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},hs=()=>({l:null,r:null,legs:null,rx:0,ry:0,rz:0,y:0,spin:0,rootSpin:0}),gs=(e,t)=>{e.l=t(-1),e.r=t(1)},_s={jump:{dur:.8,expr:[[0,`happy`]],pose(e,t){gs(t,t=>[t*.07,.21+.015*Math.sin(e*22),-.04]),t.y=.012*Math.sin(Math.min(1,e/.8)*Math.PI)}},trick:{dur:.8,expr:[[0,`happy`]],pose(e,t){gs(t,t=>[t*.225,.05+.01*Math.sin(e*18),0]),t.spin=us*ps(e/.8),t.y=.01}},"landing-nice":{dur:.9,expr:[[0,`happy`]],pose(e,t){t.r=[.09,.2+.03*Math.sin(e*16),-.08],t.rz=-.08,t.y=.008*Math.sin(Math.min(1,e/.3)*Math.PI)}},tumble:{dur:1,expr:[[0,`dizzy`]],pose(e,t){let n=8*us*e,r=1-ps((e-.85)/.15);gs(t,e=>[e*(.14+.07*Math.sin(n+e*1.3))*r,.1+.09*Math.cos(n*1.1+e)*r,(-.05+.06*Math.sin(n+e*2))*r]),t.legs=e=>[.05*Math.sin(n+e*1.7)*r,.06*(1+Math.sin(n*1.2+e))*r,.04*Math.cos(n+e)*r],t.rz=.16*Math.sin(n)*r,t.rx=.1*Math.sin(n*.7)*r}},bump:{dur:.6,expr:[[0,`surprised`]],pose(e,t){let n=Math.sin(Math.min(1,e/.6)*Math.PI);gs(t,e=>[e*.13,.12,.02]),t.rx=.34*n,t.y=.006*n}},pickup:{dur:.7,expr:[[0,`happy`]],pose(e,t){t.r=[.07+.02*Math.sin(e*18),.2,-.06],t.y=.006*Math.sin(Math.min(1,e/.7)*Math.PI)}},overtake:{dur:.9,expr:[[0,`happy`]],pose(e,t){t.ry=.5*Math.sin(Math.min(1,e/.9)*Math.PI)**.5,t.r=[.09,.17,-.1]}},overtaken:{dur:1.2,expr:[[0,`surprised`],[.4,`determined`]],pose(e,t){t.rx=e<.4?.16:0,gs(t,()=>null)}},wave:{dur:1.4,expr:[[0,`happy`]],pose(e,t){t.r=[.08+.05*Math.sin(e*15),.19,-.02],t.rz=-.05}},select:{dur:1.8,expr:[[0,`happy`]],pose(e,t){t.rootSpin=e<.8?us*ps(e/.8):0,e>=.8&&(t.r=[.08+.03*Math.sin(e*12),.2,-.04]),t.y=e<.8?.01*Math.sin(e/.8*Math.PI):0}},poke0:{dur:1.3,expr:[[0,`surprised`],[.5,`happy`]],pose(e,t){e<.5?(gs(t,e=>[e*.12,.13,0]),t.rx=.22,t.y=.012):(t.r=[.07,.19,-.05],t.y=.006*Math.sin((e-.5)*10))}},poke1:{dur:1.2,expr:[[0,`happy`]],pose(e,t){t.rootSpin=e<.8?us*ps(e/.8):0,gs(t,e=>[e*.16,.08,0])}},poke2:{dur:1.5,expr:[[0,`dizzy`],[.8,`happy`]],pose(e,t){t.rz=e<.8?.2*Math.sin(e*16):0,t.ry=e<.8?.3*Math.sin(e*11):0,e<.8&&gs(t,t=>[t*.12,.12+.04*Math.sin(e*14+t),-.03])}}},vs={1:`happy`,2:`happy`,3:`normal`,4:`sad`};function ys(e,t,n){if(e===1)gs(n,e=>[e*(.08+.03*Math.sin(t*9+e)),.2+.02*Math.cos(t*9),-.03]),n.y=.03*Math.abs(Math.sin(t*Math.PI*1.6)),n.rz=.05*Math.sin(t*7);else if(e===2){let e=.5+.5*Math.sin(t*us*3);gs(n,t=>[t*(.015+.035*e),.02,-.17]),n.y=.005*(1-e)}else e===3?(gs(n,e=>[e*.17,-.02+.03*Math.sin(t*3),-.06]),n.rz=.12*Math.sin(t*1.5),n.ry=.2*Math.sin(t*1.2),n.y=.008*(1+Math.sin(t*3))):(n.rx=-.38,n.y=-.01,gs(n,e=>[e*.05,-.2,-.04]),n.rz=.03*Math.sin(t*1.5))}function bs(e=`croissant`,{isPlayer:t=!1}={}){if(!$o.includes(e))throw Error(`Unknown food racer: ${e}`);let n=new w;n.name=`food-racer-${e}`,n.userData.dimensions={width:.35,length:.54,height:.405};let r=[],a=new Set,o=e=>{let t=new ye(e);return r.push(t),t},s=o({color:Xo?16777215:ts[e],map:Xo,roughness:e===`coffee`?.3:.55,metalness:0,bumpMap:Xo,bumpScale:e===`coffee`?3e-4:.0014});s.name=`food-surface-${e}`;let l=o({color:e===`macaron`?12335476:e===`coffee`?13875610:10705702,roughness:.62}),u=o({color:e===`macaron`?16771543:16767374,roughness:.62}),d=o({color:2570818,roughness:.84}),f=o({color:7046539,roughness:.9}),p=o({color:16047787,roughness:.65}),m=o({color:1581865,roughness:.82}),h=o({color:11979729,metalness:.76,roughness:.27}),g=o({color:14527573,metalness:.7,roughness:.32}),_=o({color:2235161,roughness:.25}),v=o({color:16776171,roughness:.17}),y=o({color:3480339,roughness:.22}),b=(e,t,n,r,i)=>{a.add(t);let o=new L(t,n);return o.castShadow=!0,o.receiveShadow=!0,r&&o.position.set(...r),i&&o.rotation.set(...i),e.add(o),o},x=(t,n,r,i)=>b(t,rs(n,e),s,r,i),C=(t,n,r,i,a=!1)=>{let o=new ke(as(n,a),Math.max(12,n.length*5),r,7,a);return b(t,i===s?rs(o,e):o,i)};b(n,os(.205,.027,.38),h,[0,.061,0]);for(let e of[-.165,.165])b(n,new c(.007,.007,.29,8),h,[0,.038,e],[0,0,Math.PI/2]);b(n,os(.14,.025,.15),d,[0,.1725,.035]),b(n,os(.14,.125,.028),d,[0,.224,.095],[-.16,0,0]),C(n,[[-.055,.19,.079],[-.055,.26,.108],[.055,.26,.108],[.055,.19,.079]],.004,f);for(let e of[-.052,.052])b(n,os(.043,.006,.07,.002),h,[e,.041,-.205],[-.1,0,0]);if(e===`croissant`){let e=as([[-.115,.094,-.218],[-.135,.1,-.09],[-.112,.108,.115],[0,.115,.207],[.112,.108,.115],[.135,.1,-.09],[.115,.094,-.218]]);x(n,is(e,e=>.014+.034*Math.sin(Math.PI*e)**.6,{axis:Qo(0,1,0),depth:.9}));for(let t=1;t<=11;t++){let r=t/12,i=e.getPoint(r),a=e.getTangent(r),o=Qo(0,1,0).cross(a).normalize(),s=.014+.034*Math.sin(Math.PI*r)**.6;C(n,Array.from({length:17},(e,t)=>i.clone().addScaledVector(o,Math.cos(t/16*Math.PI*2)*s*1.008).addScaledVector(Qo(0,1,0),Math.sin(t/16*Math.PI*2)*s*.9).toArray()),.0014,t%2?l:u)}}else if(e===`macaron`){for(let e of[.093,.143])x(n,ss(.153,.036,.245),[0,e,0]);b(n,ss(.15,.018,.235),u,[0,.118,0]);for(let e=0;e<28;e++){let t=e/28*Math.PI*2;b(n,ss(.012,.008,.012),u,[Math.cos(t)*.144,.118,Math.sin(t)*.224])}}else if(e===`baguette`){x(n,ss(.132,.063,.252),[0,.113,0]);for(let e=0;e<5;e++){let t=-.17+e*.08;C(n,[[-.077,.153,t-.025],[0,.175,t],[.077,.153,t+.025]],.005,u),C(n,[[-.068,.159,t-.025],[0,.179,t],[.068,.159,t+.025]],.0018,l)}}else{let e=[[0,.062],[.11,.062],[.131,.076],[.148,.151],[.146,.17],[.137,.174],[.131,.157],[.115,.081],[0,.081]].map(e=>new Re(...e)),t=new Ue(e,48);t.scale(1,1,1.63),x(n,t),b(n,new c(.128,.128,.003,48).scale(1,1,1.63),y,[0,.157,0]),C(n,[[.135,.156,.01],[.164,.151,.018],[.168,.103,.025],[.133,.095,.03]],.009,s),b(n,new je(.143,.006,8,48).rotateX(Math.PI/2).scale(1,1,1.63),g,[0,.17,0])}let T=[],E=[];for(let e of[-.165,.165])for(let t of[-1,1]){let r=new w;r.position.set(t*.145,.038,e),n.add(r),E.push(r);let a=new w;r.add(a),T.push(a),b(a,new c(.038,.038,.06,24,1,!0).rotateZ(Math.PI/2),m);for(let e of[-1,1]){b(a,new i(.023,.038,24).rotateY(e*Math.PI/2),m,[e*.03,0,0]),b(a,new c(.024,.024,.002,20).rotateZ(Math.PI/2),g,[e*.0278,0,0]),b(a,new c(.009,.009,.004,12).rotateZ(Math.PI/2),h,[e*.0275,0,0]);for(let t=0;t<5;t++){let n=t*Math.PI*2/5;b(a,new S(.0024,6,4),h,[e*.027,Math.sin(n)*.016,Math.cos(n)*.016])}}for(let e of[-.021,0,.021])b(a,new je(.0372,8e-4,4,24).rotateY(Math.PI/2),d,[e,0,0])}let D=new w;D.position.set(0,.204,-.1275),D.rotation.x=-25*Math.PI/180,n.add(D);let O=new w;O.name=`steering-rim`,D.add(O),b(O,new je(.055,.0048,8,32),m),b(O,new c(.009,.009,.012,10).rotateX(Math.PI/2),g);for(let e of[-Math.PI/2,Math.PI/6,Math.PI*5/6])C(O,[[0,0,0],[Math.cos(e)*.049,Math.sin(e)*.049,0]],.0035,h);C(n,[[0,.071,-.104],[0,.204,-.1275]],.006,h);let k=new w;k.name=`seated-food-driver`,n.add(k);let A=new w;A.position.set(0,.21,.04),k.add(A);let j=new w;j.name=`food-body`,j.position.y=-.325,A.add(j);let ee=[],te=(e,t,n)=>{let r=x(j,e,t,n);return ee.push(r),r};if(e===`croissant`){let e=as([[-.125,.35,.012],[-.108,.415,0],[-.06,.455,0],[0,.464,0],[.06,.455,0],[.108,.415,0],[.125,.35,.012]]);te(is(e,e=>.014+.045*Math.sin(Math.PI*e)**.7,{depth:1.26})),te(is(as([[0,.254,.008],[0,.288,.01],[0,.338,.002],[0,.389,-.003],[0,.418,0]]),e=>.018+.05*Math.sin(Math.PI*e)**.55,{axis:Qo(1,0,0),depth:.88,segments:32}));for(let t=1;t<12;t++){let n=t/12,r=e.getPoint(n),i=Qo(0,0,1).cross(e.getTangent(n)).normalize(),a=.014+.045*Math.sin(Math.PI*n)**.7;C(j,Array.from({length:17},(e,t)=>r.clone().addScaledVector(i,Math.cos(t/16*Math.PI*2)*a*1.004).addScaledVector(Qo(0,0,1),Math.sin(t/16*Math.PI*2)*a*1.265).toArray()),.0013,t%3?l:u)}for(let e=0;e<5;e++)C(j,[[-.045,.29+e*.022,-.023],[0,.3+e*.022,-.044],[.045,.29+e*.022,-.023]],.0016,u)}else if(e===`macaron`){te(ss(.139,.133,.041),[0,.385,-.033]),te(ss(.139,.133,.041),[0,.385,.033]),b(j,ss(.134,.126,.028),u,[0,.385,0]),ee.push(j.children.at(-1));for(let e=0;e<32;e++){let t=e/32*Math.PI*2;b(j,ss(.008,.008,.013),u,[Math.cos(t)*.13,.385+Math.sin(t)*.124,0])}}else if(e===`baguette`){te(ss(.091,.134,.075),[0,.385,0]);for(let e=0;e<4;e++){let t=.292+e*.058;C(j,[[-.054,t-.008,-.048],[-.014,t+.01,-.073],[.051,t+.022,-.054]],.006,u),C(j,[[-.05,t-.008,-.053],[-.014,t+.01,-.075],[.047,t+.021,-.059]],.0015,l)}}else{let e=[[0,.251],[.075,.251],[.091,.271],[.102,.496],[.1,.518],[.089,.518],[.087,.496],[.072,.272],[0,.272]].map(e=>new Re(...e));te(new Ue(e,48)),b(j,new c(.089,.089,.004,48),y,[0,.5,0]),b(j,new je(.097,.006,10,48).rotateX(Math.PI/2),u,[0,.512,0]);let t=C(j,[[.096,.459,0],[.132,.458,0],[.135,.37,0],[.091,.354,0]],.01,s);ee.push(t),C(j,[[-.028,.505,-.006],[.015,.506,-.025],[.038,.506,.006],[0,.506,.029],[-.025,.506,.004],[.009,.506,-.008]],.004,u)}let ne=new xe,re=(t,r)=>{n.updateMatrixWorld(!0);let i=j.localToWorld(Qo(t,r,-1)),a=Qo(0,0,1).transformDirection(j.matrixWorld);ne.set(i,a);let o=ne.intersectObjects(ee,!1);if(!o.length)throw Error(`Face anchor misses ${e} at ${t},${r}`);return j.worldToLocal(o[0].point.clone()).z},ie=[],ae=[],M=new w;M.name=`face-expression`,j.add(M);for(let e of[-1,1]){let t=e*.032,n=.43,r=re(t,n),i=new w;i.name=e<0?`eye-left`:`eye-right`,i.position.set(t,n,r-.001),j.add(i),ie.push(i),i.userData.side=e,b(i,ss(.014,.019,.006),l,[0,0,.001]),b(i,ss(.011,.015,.009),_,[0,0,-.001]),b(i,ss(.0036,.0045,.0018),v,[-.003,.004,-.009]),b(i,ss(.0014,.0018,.001),v,[.003,-.004,-.009]);let a=.453,o=re(t,a)-.001,s=new w;s.name=e<0?`brow-left`:`brow-right`,s.position.set(t,a,o),j.add(s),ae.push({group:s,side:e,y:a});let c=[];for(let e=0;e<6;e++){let n=t-.015+e*.006,r=a+Math.sin(e/5*Math.PI)*.004;c.push([n-t,r-a,re(n,r)-.001-o])}C(s,c,.0022,l)}b(j,ss(.006,.006,.007),l,[0,.411,re(0,.411)-.001]);let se={},N=(e,t)=>{let n=new w;n.name=`mouth-`+e,n.visible=!1,M.add(n),t(n),se[e]=n},ce=(e,t,n,r)=>{let i=[];for(let e=0;e<13;e++){let r=e/12,a=(r*2-1)*t,o=n(r);i.push([a,o,re(a,o)-7e-4])}C(e,i,r,_)};N(`smile`,e=>ce(e,.02,e=>.395-.006*Math.sin(e*Math.PI),.0025)),N(`grin`,e=>{ce(e,.027,e=>.4-.014*Math.sin(e*Math.PI),.003),b(e,ss(.021,.007,.004),_,[0,.392,re(0,.392)-.0016])}),N(`o`,e=>b(e,ss(.0085,.0115,.004),_,[0,.392,re(0,.392)-.0015])),N(`wavy`,e=>ce(e,.022,e=>.393+.004*Math.sin(e*Math.PI*3),.0025)),N(`flat`,e=>ce(e,.015,()=>.393,.0027)),N(`frown`,e=>ce(e,.019,e=>.39+.007*Math.sin(e*Math.PI),.0025)),se.smile.visible=!0;for(let e of[-1,1]){let t=e*.049,n=.408;b(j,ss(.009,.004,.0018),u,[t,n,re(t,n)-.001])}let le=[];for(let e of[-1,1]){let t=new w,n=new w;k.add(t,n);let r=(e,t)=>({upper:b(e,new c(t,t*1.06,1,10),d),lower:b(e,new c(t*.88,t,1,10),d),joint:b(e,new S(t*1.1,12,8),d),cuff:b(e,new S(t*1.08,12,8),f)}),i=new w;i.name=e<0?`hand-left`:`hand-right`,k.add(i),b(i,os(.024,.03,.021,.007),p);for(let e=0;e<3;e++)b(i,new st(.0036,.014,3,5),p,[-.007+e*.007,-.001,-.011],[Math.PI*.36,0,0]);b(i,new st(.0045,.013,3,6),p,[e*-.013,.001,-.004],[0,0,e*-.6]);let a=new w;a.position.set(e*.052,.044,-.207),k.add(a),b(a,os(.035,.043,.067,.009),d,[0,.025,-.006]),b(a,os(.038,.009,.073,.003),m,[0,.0045,-.008]);for(let e=0;e<3;e++)b(a,os(.023,.002,.002,5e-4),f,[0,.038,-.02-e*.006]);le.push({side:e,arm:r(t,.012),leg:r(n,.016),hand:i,boot:a})}let ue=(e,t,n)=>{e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.setFromUnitVectors(Qo(0,1,0),n.clone().sub(t).normalize()),e.scale.y=t.distanceTo(n)};function de(e,t,n,r,i){let a=n.clone().sub(t),o=ns(a.length(),.001,r*2-1e-4),s=a.normalize(),c=i.clone().addScaledVector(s,-i.dot(s));c.lengthSq()<1e-8&&(c=Qo(0,0,-1)),c.normalize();let l=t.clone().addScaledVector(s,o*.5).addScaledVector(c,Math.sqrt(Math.max(0,r*r-o*o*.25)));ue(e.upper,t,l),ue(e.lower,l,n),e.joint.position.copy(l),e.cuff.position.copy(t).lerp(l,.14),e.cuff.scale.set(1,.45,1)}let fe=new me({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.27}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;uniform float opacity;void main(){float a=1.-smoothstep(.1,.5,length(vUv-.5));gl_FragColor=vec4(.08,.07,.05,a*opacity);}`});r.push(fe);let pe=b(n,new oe(.44,.65),fe,[0,.003,0],[-Math.PI/2,0,0]);pe.castShadow=!1,pe.name=`contact-shadow`;let ge=ms($o.indexOf(e)*7919+13),_e={t:-1,next:2.5+2*ge(),starts:[],gaps:[]},ve={name:`normal`,remaining:null},be={...cs.normal},P=null,Se=!1,Ce=null,we=0,Te=0,Ee=0,De=3+3*ge(),Oe=0,Ae=0,F={"-1":0,1:0},Me=0,I={x:0,y:0,z:0,by:0},Ne=(e,t)=>{if(!cs[e])throw Error(`Unknown expression: ${e}`);ve.name=e,ve.remaining=t>0?t:null},R=()=>{let e=P.def.expr;for(;P.idx<e.length&&P.t>=e[P.idx][0];){let t=e[P.idx+1];Ne(e[P.idx][1],(t?t[0]:P.def.dur)-e[P.idx][0]),P.idx++}},Pe=()=>Ce??(z.mode===`celebrate`?1:4);function Fe(e){if(e===`boost`)return Te=.25,!0;let t=_s[e];if(!t)return!1;let n=ls[e];return e===`landing-nice`&&P&&(P.type===`jump`||P.type===`trick`)&&(P=null),Se&&n<ls.finish||P&&ls[P.type]>n?!1:(P={type:e,def:t,t:0,idx:0},R(),!0)}let z={root:k,mode:`idle`,activeAction:null,setMode(e){if(e===this.mode)return;let t=this.mode;this.mode=e,e===`celebrate`||e===`defeat`?Se||(Se=!0,we=0,P&&ls[P.type]<ls.finish&&(P=null)):(t===`celebrate`||t===`defeat`||e===`idle`)&&(Se=!1,Ce=null,P=null,e===`idle`&&(ve.name=`normal`,ve.remaining=null,Te=0))},setExpression:Ne,react:Fe,finish(e){Ce=Math.min(4,Math.max(1,e|0||4)),this.setMode(Ce===1?`celebrate`:`defeat`)},setFinishRank(e){Ce=Math.min(4,Math.max(1,e|0||4))},setBoost(e){e&&(Te=.25)},select(){return Fe(`select`)},poke(){this.pokeCount=this.pokeCount||0;let e=Fe(`poke`+this.pokeCount%3);return e&&this.pokeCount++,e},clearReaction(){P=null},getState(){return{expression:ve.name,effective:B(),reaction:P?P.type:null,reactionTime:P?P.t:0,finish:Se?Pe():null,armWeights:[F[-1],F[1]],legWeight:Me,blinkStarts:_e.starts.slice(),blinkGaps:_e.gaps.slice(),blinking:_e.t>=0,boost:Te>0}},update(){}};function B(){return ve.name===`normal`?Se?vs[Pe()]:Te>0?`determined`:`normal`:ve.name}let Ie=(e,t,n,r)=>e<t?Math.min(t,e+n*r):Math.max(t,e-n*r),Le=Qo(0,1,0),ze=new he,V=0,Be=0,Ve=new w;n.add(Ve);let He=o({color:16761936,emissive:16737536,emissiveIntensity:1.2,transparent:!0,opacity:.8,depthWrite:!1});for(let e=0;e<8;e++)b(Ve,new it(.009),He,[(e%2?1:-1)*.1,.06,.24+e*.025]);function We(t,{steer:r=0,speed:i=0,boost:a=!1,enabled:o=!0}={}){let s=Math.min(.1,Math.max(0,t||0));V+=s,Be-=i*(t||0)/.038,T.forEach((e,t)=>{e.rotation.x=Be,E[t].rotation.y=t<2?r*.42:0}),O.rotation.z=-r*.45,ve.remaining!==null&&(ve.remaining-=s,ve.remaining<=0&&(ve.name=`normal`,ve.remaining=null)),a&&(Te=Math.max(Te,.25));let c=Te>0;if(Te=Math.max(0,Te-s),Se&&(we+=s),P&&(P.t+=s,R(),P.t>=P.def.dur&&(P=null)),z.mode===`idle`&&!P&&!Se&&(Ee+=s,Ee>=De&&(Ee=0,De=6,Fe(`wave`))),Oe=Ie(Oe,+(z.mode===`idle`&&!Se),s,4),_e.t>=0)_e.t+=s,_e.t>=.12&&(_e.t=-1);else if(V>=_e.next){_e.t=0,_e.starts.push(V);let e=2.5+2*ge();_e.gaps.push(e),_e.next=V+e}let l=_e.t>=0?Math.max(.12,Math.abs(_e.t-.06)/.06):1,u=cs[B()],d=s>0?1-Math.exp(-s*22):1;for(let e of[`ex`,`ey`,`er`,`by`,`br`,`spin`])be[e]+=(u[e]-be[e])*d;for(let e of ie){let t=e.userData.side;e.scale.set(be.ex,be.ey*l,1),e.rotation.z=t*be.er+(be.spin>.5?V*be.spin*(t<0?1:-1):0)}for(let e of ae)e.group.position.y=e.y+be.by,e.group.rotation.z=e.side*be.br;for(let e in se)se[e].visible=e===u.mouth;let f=hs();P?P.def.pose(P.t,f):Se?ys(Pe(),we,f):z.mode===`idle`&&(f.y=.022*Math.sin(V*us*1.2),f.rz=.02*Math.sin(V*us*.6)),f.y*=P||Se?1:Oe;let p=z.mode===`celebrate`,m=1+.004*Math.sin(V*3.2);j.scale.y=m,j.position.y=-.325*m;let h=s>0?1-Math.exp(-s*20):1;I.x+=((c?-.2:0)+f.rx-I.x)*h,I.y+=(f.ry-I.y)*h,I.z+=(-r*.045+f.rz+(p&&!P?Math.sin(V*7)*.02:0)-I.z)*h,I.by+=(f.y-I.by)*h,A.rotation.x=I.x,A.rotation.z=I.z,A.rotation.y=I.y+f.spin,A.position.y=.21+I.by;let g=f.rootSpin;(g!==0||Ae!==0)&&(n.rotation.y=g),Ae=g,n.updateMatrixWorld(!0);let _=A.rotation.y;Me=Ie(Me,+!!f.legs,s,1/fs);for(let t of le){let r=e===`baguette`?.067:e===`coffee`?.085:.105,i=n.worldToLocal(j.localToWorld(Qo(t.side*r,.44,-.02))),a=n.worldToLocal(O.localToWorld(Qo(t.side*.043,.0343,0))),o=t.side<0?f.l:f.r,c=String(t.side);F[c]=Ie(F[c],+!!o,s,1/fs),o&&(t.reach=Qo(...o));let l=a.clone();if(F[c]>0&&t.reach){let e=t.reach.clone();e.length()>ds&&e.setLength(ds),e.applyAxisAngle(Le,_),l.lerp(i.clone().add(e),ps(F[c]))}de(t.arm,i,l,.12,Qo(t.side,-.2,.05)),t.hand.position.copy(l),t.hand.quaternion.copy(D.quaternion).multiply(O.quaternion),F[c]>0&&t.hand.quaternion.slerp(ze,ps(F[c])*.6);let u=n.worldToLocal(j.localToWorld(Qo(t.side*.048,.325,0))),d=Qo(t.side*.052,.08,-.195),p=Qo(t.side*.052,.044,-.207);if(f.legs&&(t.legOff=Qo(...f.legs(t.side))),Me>0&&t.legOff){let e=t.legOff.clone().multiplyScalar(ps(Me));d.add(e),t.boot.position.copy(p).add(e)}else t.boot.position.copy(p);de(t.leg,u,d,.145,Qo(t.side*.2,.5,-.7))}Ve.visible=c&&o,Ve.children.forEach((e,t)=>{e.position.z=.26+(V*1.8+t*.06)%.5,e.position.y=.06+Math.sin(V*13+t)*.018,e.rotation.x=V*4+t})}function Ge(e){let t=new Map;for(let n of[...e.children])if(n.isMesh&&!n.isSkinnedMesh&&n.material!==fe){n.updateMatrix();let e=n.geometry.clone().applyMatrix4(n.matrix);a.add(e);let r=t.get(n.material)||[];r.push({g:e,mesh:n}),t.set(n.material,r)}for(let[n,r]of t)if(r.length>1){let t=Fa(r.map(e=>{if(!e.g.index)return e.g;let t=e.g.toNonIndexed();return a.add(t),t}),!1);if(!t)continue;r.forEach(t=>e.remove(t.mesh)),b(e,t,n)}}T.forEach(Ge),Ge(j),Ge(n),le.forEach(e=>{Ge(e.hand),Ge(e.boot)});let Ke=e=>{n.userData.isPlayer=!!e};return Ke(t),We(0),n.userData.faceAnchors=ie.map(e=>e.position.toArray()),n.userData.foodType=e,{root:n,wheels:T,driver:z,update:We,setPlayer:Ke,dispose(){a.forEach(e=>e.dispose()),r.forEach(e=>e.dispose()),n.removeFromParent()}}}var xs=1e-7,Ss=e=>Array.isArray(e)&&e.length>=3&&e.slice(0,3).every(Number.isFinite),Cs=(e,t)=>Math.hypot(t[0]-e[0],t[2]-e[2]),ws=(e,t,n)=>Math.max(t,Math.min(n,e));function Ts(e){if(!e||typeof e!=`object`)throw Error(`course.json がオブジェクトではありません`);if(e.laps!==2)throw Error(`course.json の laps は2を指定してください`);if(!Array.isArray(e.points)||e.points.length<4||!e.points.every(Ss))throw Error(`course.json points は地上位置の配列を4点以上指定してください`);if(!Number.isFinite(e.halfWidth)||e.halfWidth<=0)throw Error(`course.json halfWidth が不正です`);if(e.raceTrack?.laneWidths&&(e.raceTrack.laneWidths.length!==e.points.length||!e.raceTrack.laneWidths.every(e=>Number.isFinite(e)&&e>0)))throw Error(`course.json laneWidths は各点の正の車線幅を指定してください`);if(e.gateHeightTolerance!==void 0&&(!Number.isFinite(e.gateHeightTolerance)||e.gateHeightTolerance<=0))throw Error(`course.json gateHeightTolerance が不正です`);if(!Array.isArray(e.spawns)||e.spawns.length!==4)throw Error(`course.json spawns は4台分必要です`);for(let t of e.spawns)if(!t||!Ss(t.position)||!Number.isFinite(t.yaw))throw Error(`course.json のspawn位置またはyawが不正です`);if(e.targetSpeeds!==void 0&&(!Array.isArray(e.targetSpeeds)||e.targetSpeeds.length!==e.points.length||!e.targetSpeeds.every(e=>Number.isFinite(e)&&e>0)))throw Error(`course.json targetSpeeds は各点の正の有限速度を指定してください`);if(Es(e).segmentLengths.some(e=>e<.25))throw Error(`course.json に近接または重複したゲートがあります`);return e}function Es(e){let{points:t}=e,n=t.length,r=t.map((e,r)=>Cs(e,t[(r+1)%n])),i=[0];for(let e of r)i.push(i.at(-1)+e);return{segmentLengths:r,cumulative:i,tangents:t.map((e,r)=>{let i=t[(r-1+n)%n],a=t[(r+1)%n],o=a[0]-i[0],s=a[2]-i[2];Math.hypot(o,s)<xs&&(o=t[(r+1)%n][0]-e[0],s=t[(r+1)%n][2]-e[2]);let c=Math.hypot(o,s)||1;return[o/c,0,s/c]}),totalLength:i.at(-1)}}function Ds(e,t){return e[0]*t[0]+e[2]*t[2]}function Os(e,t,n){let r=n[0]-t[0],i=n[2]-t[2],a=r*r+i*i;return a<xs?0:ws(((e[0]-t[0])*r+(e[2]-t[2])*i)/a,0,1)}var ks=class{constructor(e,{laps:t=2}={}){Ts(e),this.course=e,this.laps=t,this.metrics=Es(e),this.nextGateIndex=1,this.completedLaps=0,this.lastGateIndex=0,this.progressDistance=0,this.elapsed=0,this.finishedAt=null,this.finishPlace=null}stepTime(e){this.finishedAt===null&&Number.isFinite(e)&&e>0&&(this.elapsed+=Math.min(e,.1))}update(e,t){if(this.finishedAt!==null||!Ss(e)||!Ss(t))return null;let n=[t[0]-e[0],0,t[2]-e[2]],r=[],i=-1/0;for(let a=0;a<this.course.points.length;a+=1){let a=this.nextGateIndex,o=this.course.points[a],s=this.metrics.tangents[a],c=Ds([e[0]-o[0],0,e[2]-o[2]],s),l=Ds([t[0]-o[0],0,t[2]-o[2]],s),u=Ds(n,s);if(c>=-1e-7||l<-1e-7||u<=xs)break;let d=ws(c/(c-l),0,1);if(d<=i+xs)break;let f=e[0]+n[0]*d,p=e[2]+n[2]*d,m=[s[2],0,-s[0]];if(Math.abs((f-o[0])*m[0]+(p-o[2])*m[2])>(this.course.raceTrack?.laneWidths?.[a]/2||this.course.halfWidth))break;let h=e[1]+(t[1]-e[1])*d;if(this.course.gateHeightTolerance&&Math.abs(h-o[1])>this.course.gateHeightTolerance)break;if(r.push(a),i=d,this.lastGateIndex=a,a===0){if(this.completedLaps+=1,this.completedLaps>=this.laps){this.finishedAt=this.elapsed;break}this.nextGateIndex=1}else this.nextGateIndex=(a+1)%this.course.points.length}return this.#e(t),r.length?{gateIndex:r.at(-1),crossedGateIndices:r,completedLaps:this.completedLaps,finished:this.finishedAt!==null}:null}#e(e){if(this.finishedAt!==null){this.progressDistance=this.laps*this.metrics.totalLength;return}let t=this.course.points.length,n=this.nextGateIndex,r=(n-1+t)%t,i=this.course.points[r],a=this.course.points[n],o=Os(e,i,a),s=(n===0?this.metrics.totalLength:this.metrics.cumulative[n])-this.metrics.segmentLengths[r]+o*this.metrics.segmentLengths[r];this.progressDistance=this.completedLaps*this.metrics.totalLength+s}};function As(e){return[...e].sort((e,t)=>{let n=e.progress,r=t.progress,i=n.finishedAt!==null;return i===(r.finishedAt!==null)?i&&n.finishedAt!==r.finishedAt?n.finishedAt-r.finishedAt:r.progressDistance-n.progressDistance||n.elapsed-r.elapsed:i?-1:1})}function js(e,t,n,r){let{points:i}=e,a=i.length,o=t.nextGateIndex,s=(o-1+a)%a,c=Os(n,i[s],i[o]),l=Math.max(0,r);for(let e=0;e<a+2;e+=1){let e=i[s],t=i[(s+1)%a],n=Cs(e,t),r=(1-c)*n;if(l<=r||n<xs){let r=n<xs?0:ws(c+l/n,0,1);return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}l-=r,s=(s+1)%a,c=0}return[...i[o]]}function Ms(e,t,n=.08,r=0){let i=t.lastGateIndex,a=e.points[i],o=t.metrics.tangents[i];return{position:[a[0]-o[0]*n,a[1]+r,a[2]-o[2]*n],yaw:Math.atan2(-o[0],-o[2]),gateIndex:i}}var Ns=new za,Ps=new Wo,Fs=new URL(`./`,document.baseURI);Ps.setDecoderPath(new URL(`decoders/draco/`,Fs).href),Ps.preload(),Ns.setDRACOLoader(Ps);function Is(e){let t=new URL(`./`,document.baseURI);return new URL(`assets/${e.replace(/^\/+/,``)}`,t).href}async function Ls(e,t,n){let r=await fetch(e,{signal:n,cache:`no-store`});if(!r.ok)throw Error(`${t}: HTTP ${r.status} ${r.statusText}`);return r}async function Rs(e,t,n){let r=await Ls(e,t,n);try{return await r.json()}catch(e){throw Error(`${t}: JSONを読めません (${e.message})`)}}async function zs(e,t,n){if(n?.aborted)throw new DOMException(`読み込みを中止しました`,`AbortError`);try{return await Ns.loadAsync(e)}catch(e){throw Error(`${t}: glTFを読めません (${e?.message||e})`)}}function Bs(e){if(e.byteLength%4)throw Error(`collision vertex binaryのbyte数が4の倍数ではありません`);if(new Uint8Array(new Uint32Array([1]).buffer)[0]===1)return new Float32Array(e);let t=new DataView(e),n=new Float32Array(e.byteLength/4);for(let e=0;e<n.length;e+=1)n[e]=t.getFloat32(e*4,!0);return n}function Vs(e){if(e.byteLength%4)throw Error(`collision index binaryのbyte数が4の倍数ではありません`);if(new Uint8Array(new Uint32Array([1]).buffer)[0]===1)return new Uint32Array(e);let t=new DataView(e),n=new Uint32Array(e.byteLength/4);for(let e=0;e<n.length;e+=1)n[e]=t.getUint32(e*4,!0);return n}async function Hs(e){let t=Is(`bistro/collision.json`),n=await Rs(t,`collision.json`,e);for(let e of[`verticesUrl`,`indicesUrl`,`vertexCount`,`indexCount`])if(!(e in n))throw Error(`collision.json に ${e} がありません`);if(!Number.isInteger(n.vertexCount)||n.vertexCount<3||!Number.isInteger(n.indexCount)||n.indexCount<3||n.indexCount%3!=0)throw Error(`collision.json の頂点数またはindex数が不正です`);let r=new URL(n.verticesUrl,t).href,i=new URL(n.indicesUrl,t).href,[a,o]=await Promise.all([Ls(r,`collision vertices`,e),Ls(i,`collision indices`,e)]),[s,c]=await Promise.all([a.arrayBuffer(),o.arrayBuffer()]),l=Bs(s),u=Vs(c);if(l.length!==n.vertexCount*3)throw Error(`collision頂点数が不一致です: expected ${n.vertexCount*3}, got ${l.length}`);if(u.length!==n.indexCount)throw Error(`collision index数が不一致です: expected ${n.indexCount}, got ${u.length}`);for(let e=0;e<l.length;e+=1)if(!Number.isFinite(l[e]))throw Error(`collision頂点 ${Math.floor(e/3)} に有限でない値があります`);for(let e=0;e<u.length;e+=1)if(u[e]>=n.vertexCount)throw Error(`collision index ${e} が頂点数を超えています`);return{config:n,vertices:l,indices:u,sourceUrl:t}}async function Us({signal:e,onProgress:t=()=>{}}={}){let n=[[`街の表示`,`bistro/city.glb`,t=>zs(t,`city.glb`,e)],[`市街地サーキット`,`bistro/course-d36.json`,t=>Rs(t,`course-d36.json`,e)],[`食品の表面`,`food/food-atlas-d34.png`,e=>new k().loadAsync(e)]],r=0,[i,a,o,s,c]=await Promise.all([...n.map(async([e,i,a])=>{t(`素材を読み込み中: ${e} (${r}/${n.length})`);let o=await a(Is(i));return r+=1,t(`素材を読み込み中: ${e} (${r}/${n.length})`),o}),Hs(e),new Ko().loadAsync(Is(`bistro/environment.hdr`))]);return Ts(a),o.colorSpace=y,o.anisotropy=8,Zo(o),{city:i,course:a,kart:null,drivers:{croissant:null,macaron:null,baguette:null,coffee:null},collision:s,environment:c}}var Ws=Object.freeze([.8,.84,.88]),Gs=Object.freeze(Ws.map(e=>e*(K?.maxSpeed??6))),Ks=4.4,qs=Object.freeze([.15,.3,.45]),Js=Object.freeze([-.7,-.233,.233,.7]),Ys=.55,Xs=.17,Zs=3.5;function Qs(e=.45){let t=Number.isFinite(e)&&e>0?e:.45;return Js.map(e=>e*t)}var $s=Object.freeze(Qs()),ec=[0,1,3,2],tc=Object.freeze([-1.2,.8,2.2]),nc=.8,rc=Object.freeze([3.8,3.95,4.1]);function ic({aiIndex:e=0,signedGap:t=0,playerSpeed:n=0,playerRemaining:r=1/0}={}){let i=q(Math.round(e),0,2);if(r<=40)return rc[i];let a=tc[i],o=t>a+.5?0:.6;return q(Math.max(0,n)+nc*(a-t),o,5)}function ac(e,t){let n=t>1.5?1-.4*q((t-1.5)/5,0,1):t<-1.5?1+.2*q((-t-1.5)/5,0,1):1;return Math.min(Ks,e*n)}function oc(e,t=0,n=.45){let r=q(e,0,3);return{column:r,desiredColumn:r,side:Qs(n)[r],speedCap:Gs[t]??Gs[1],lastDecision:-1/0,sequenceStep:0,nextSequenceAt:(qs[t]??.3)+Zs,reacting:!0,avoidingObstacle:!1,obstacleAvoidances:0,hopNeeded:!1}}var sc=(e,t,n)=>e.along>=0&&e.along<=n&&Math.abs((e.lateral??e.offset??0)-t)<(e.halfWidth??(e.width??.22)*.5)+K.halfWidth+.06;function cc(e,t,n=.45,r=1,i=[]){if(e<0||e>=$s.length||!Number.isInteger(e))return!1;let a=Qs(n)[e]*r;return!t.some(e=>Math.abs(e.along)<=.45&&Math.abs(e.lateral-a)<.171)&&!i.some(e=>sc(e,a,2.5))}function lc(e,{index:t,aiIndex:n,elapsed:r,signedGap:i,traffic:a=[],obstacles:o=[],ramps:s=[],curvature:c=0,halfWidth:l=.45,sideLimit:u=1/0,dt:d,playerSpeed:f,playerRemaining:p}){let m={...e},h=Gs[n]??Gs[1],g=qs[n]??.3,_=Number.isFinite(d)?q(d,0,.1):0,v=Number.isFinite(f)?ic({aiIndex:n,signedGap:i,playerSpeed:f,playerRemaining:p}):ac(h,i);if(m.speedCap+=(v-m.speedCap)*(1-Math.exp(-_/.4)),m.avoidingObstacle=!1,m.hopNeeded=!1,m.reacting=r+1e-8<g,m.reacting)return m;if(r>=m.nextSequenceAt){m.sequenceStep+=1;let e=(t+m.sequenceStep)%ec.length;ec[e]===m.column&&(e=(e+1)%ec.length),m.desiredColumn=ec[e],m.nextSequenceAt+=Zs*(1+Math.floor((r-m.nextSequenceAt)/Zs))}let y=Qs(l);if(n===0||n===2){let e=s.filter(e=>e.along>=0&&e.along<=12).sort((e,t)=>e.along-t.along)[0];e&&(m.desiredColumn=y.reduce((t,n,r)=>Math.abs(n-(e.lateral??e.offset??0))<Math.abs(y[t]-(e.lateral??e.offset??0))?r:t,0))}let b=y.map((e,t)=>t).filter(e=>cc(e,a,l,1,o));if(o.some(e=>sc(e,y[m.column],2.5))&&b.length){let e=o.filter(e=>sc(e,y[m.column],2.5)).sort((e,t)=>e.along-t.along)[0],t=Math.sign(m.side-(e.lateral??e.offset??0))||Math.sign(y[m.column]-(e.lateral??e.offset??0))||1,n=b.filter(n=>Math.sign(y[n]-(e.lateral??e.offset??0))===t),i=(n.length?n:b).sort((e,t)=>Math.abs(y[e]-m.side)-Math.abs(y[t]-m.side)||e-t)[0];i!==m.column&&(m.column=i,m.lastDecision=r,m.avoidingObstacle=!0,m.obstacleAvoidances=(m.obstacleAvoidances??0)+1)}else if(r-m.lastDecision>=1.2&&Math.abs(m.side-y[m.column])<.015){let e=a.some(e=>e.along>=.25&&e.along<=1.6&&Math.abs(e.lateral-m.side)<.171),n=Math.sign(m.desiredColumn-m.column),i=n||yc(t),o=[m.column+i,m.column-i],s=e?o.find(e=>b.includes(e)):n&&b.includes(m.column+n)?m.column+n:void 0;Number.isInteger(s)&&(m.column=s,m.lastDecision=r)}m.hopNeeded=o.some(e=>[`bump`,`obstacle`].includes(e.kind)&&(sc(e,m.side,.9)&&(!b.length||e.moving&&e.lead===0)||e.kind===`obstacle`&&sc(e,m.side,.6)));let x=Math.max(.05,u),S=q(y[m.column]*1,-x,x);return m.side+=q(S-m.side,-.55*_,Ys*_),m}function uc(e,t,n,r,{heldSeconds:i=K?.holdFull??0,boost:a=!1,boostActive:o=a}={}){if(![e,...t,...n,r].every(Number.isFinite))return 0;let{forward:s,right:c}=ua(e),l=n[0]-t[0],u=n[2]-t[2],d=l*c.x+u*c.z,f=l*s.x+u*s.z,p=l*l+u*u;if(p<1e-8)return 0;if(f<-.05)return Math.sign(-d||1);let m=Math.max(.45,Math.abs(r));return q(-2*m*d/Math.max(.09,p)/((va?.(i,{speed:m,boost:o})??2.6)*Math.max(.35,ya(m))),-1,1)}function dc(e){return q(.45+Math.max(0,e)*.22,.6,2.1)}var fc=Object.freeze({lateralMargin:.85,smoothingMeters:.6,minSpeed:1.6,brakeDeceleration:6,previewMeters:12});function pc(e){let t=Math.abs(e);if(!Number.isFinite(t)||t<.001)return 1/0;let n=e=>e*t-fc.lateralMargin*va(void 0,{speed:e,boost:!1}),r=0,i=100;if(n(i)<=0)return 1/0;for(let e=0;e<60;e+=1){let e=(r+i)/2;n(e)<=0?r=e:i=e}return r}var mc=new WeakMap;function hc(e,t){let n=e.length,r=e[(t-1+n)%n],i=e[t],a=e[(t+1)%n],o=Math.hypot(i[0]-r[0],i[2]-r[2]),s=Math.hypot(a[0]-i[0],a[2]-i[2]),c=Math.hypot(a[0]-r[0],a[2]-r[2]),l=Math.abs((i[0]-r[0])*(a[2]-r[2])-(i[2]-r[2])*(a[0]-r[0]));return o*s*c>1e-12?2*l/(o*s*c):0}function gc(e){let t=mc.get(e);if(t)return t;let{points:n}=e,r=n.length,i=e.raceTrack?.curvatures,a=n.map((e,t)=>Number.isFinite(i?.[t])?Math.abs(i[t]):hc(n,t)),o=n.map((e,t)=>Math.hypot(n[(t+1)%r][0]-e[0],n[(t+1)%r][2]-e[2])),s=a.map((e,t)=>{let n=e;for(let e of[1,-1]){let i=0;for(let s=1;s<r;s+=1){let c=((t+e*s)%r+r)%r;if(i+=e>0?o[(c-1+r)%r]:o[c],i>fc.smoothingMeters)break;n=Math.max(n,a[c])}}return n}).map(pc);return mc.set(e,s),s}function _c(e,t,n,r=fc.previewMeters,i=K.maxSpeed){let{points:a}=e,o=a.length,s=gc(e),c=t.nextGateIndex,l=(c-1+o)%o,u=a[l],d=a[c],f=d[0]-u[0],p=d[2]-u[2],m=f*f+p*p,h=m>1e-9?q(((n[0]-u[0])*f+(n[2]-u[2])*p)/m,0,1):0,g=Math.min(s[l],i),_=Math.min(s[c],i),v=Math.min(i,g+(_-g)*h),y=e=>Math.hypot(a[(e+1)%o][0]-a[e][0],a[(e+1)%o][2]-a[e][2]),b=y(l)*(1-h),x=c;for(let e=0;e<o&&b<=r;e+=1){let e=Math.min(s[x],i);v=Math.min(v,Math.sqrt(e*e+2*fc.brakeDeceleration*b)),b+=y(x),x=(x+1)%o}return Math.min(i,Math.max(v,fc.minSpeed))}function vc(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return{throttle:0,brake:0};let n=Math.max(0,t)-Math.max(0,e);return{throttle:n>.04?q(n/.85,.08,1):0,brake:n<-.16?q(-n/1.25,.12,1):0}}function yc(e){return Math.imul(e+11,1664525)+1013904223>>>0&1?1:-1}var bc=class{constructor({boostSeconds:e=1.2}={}){this.boostSeconds=Number.isFinite(e)&&e>0?e:1.2,this.cooldownSeconds=0,this.boostRemaining=0,this.cooldownRemaining=0,this.available=!1,this.uses=0}grant(){return!this.available&&(this.available=!0,!0)}tryUse({raceActive:e=!1}={}){return!e||!this.available||this.active?!1:(this.available=!1,this.boostRemaining=this.boostSeconds,this.uses+=1,!0)}step(e){!Number.isFinite(e)||e<=0||(this.boostRemaining=Math.max(0,this.boostRemaining-e),this.boostRemaining<1e-9&&(this.boostRemaining=0))}get active(){return this.boostRemaining>0}get cooldown(){return this.cooldownRemaining}},xc=`modulepreload`,Sc=function(e,t){return new URL(e,t).href},Cc={},wc=function(e){return e.pathname.endsWith(`.css`)},Tc=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Ec=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Sc(t,n);let r=s(t),i=wc(r);return Tc(Cc,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:xc,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Dc=Object.freeze({wallOuterM:.08,minOffsetM:.15,maxOffsetM:.6,laneMarginM:.1,crowdHeightM:.28,stickerLiftM:.001}),Oc=[`GO GO BISTRO!`,`FULL THROTTLE`,`CROISSANT #1`,`NO BRAKES!`,`BON APPÉTIT GP`,`SNACK ATTACK`,`MACARON MANIA`,`FASTER THAN FRIES`],kc=[[`#ff3d71`,`#ffd23f`],[`#1fb6ff`,`#fff275`],[`#ff8a00`,`#2b1a6b`],[`#00c389`,`#ffffff`],[`#8e2de2`,`#ffe259`],[`#ff2e63`,`#08d9d6`],[`#ffd400`,`#d90429`],[`#12c2e9`,`#f64f59`]],Ac=10,jc=[16739179,16767293,7064439,5084927,13073919,16752412,3065014,15817653,16777215,15167313];function Mc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Nc(e){let t=e.raceTrack,n=e.points,r=n.length,i=t.arcDistances,a=i.at(-1),o=e=>(t.elevatedSpans??[]).some(t=>e>=t.startIndex&&i[e]<=(t.descentEndArcM??t.endArcM)),s=n=>(t.laneWidths?t.laneWidths[n]:t.laneWidth??e.halfWidth*2)/2;function c(e){let c=(e%a+a)%a,l=0,u=i.length-1;for(;u-l>1;){let e=l+u>>1;i[e]<=c?l=e:u=e}let d=(l+1)%r,f=(c-i[l])/(i[l+1]-i[l]||1),p=(e,t)=>[e[0]+(t[0]-e[0])*f,e[1]+(t[1]-e[1])*f,e[2]+(t[2]-e[2])*f],m=p(n[l],n[d]),h=p(t.rightBoundary[l],t.rightBoundary[d]),g=p(t.leftBoundary[l],t.leftBoundary[d]),_=h[0]-g[0],v=h[2]-g[2],y=Math.hypot(_,v)||1;_/=y,v/=y;let b=n[d][0]-n[l][0],x=n[d][2]-n[l][2],S=Math.hypot(b,x)||1;b/=S,x/=S;let C=Math.min(h[1],t.sourceGround?.[l]?.[0]??h[1]);return{s:c,index:l,center:m,wall:h,left:g,nx:_,nz:v,tx:b,tz:x,ground:C,half:s(l),elevated:o(l)||o(d),curvature:Math.max(t.curvatures?.[l]??0,t.curvatures?.[d]??0)}}function l(e,t){let i=1/0;for(let a=0;a<r;a++){let o=n[a],c=n[(a+1)%r],l=c[0]-o[0],u=c[2]-o[2],d=l*l+u*u||1e-9,f=Math.max(0,Math.min(1,((e-o[0])*l+(t-o[2])*u)/d)),p=Math.hypot(e-(o[0]+l*f),t-(o[2]+u*f))-Math.max(s(a),s((a+1)%r))*1;p<i&&(i=p)}return i}return{at:c,laneClearance:l,length:a,halfWidth:s,elevated:o}}function Pc(e,{seed:t=3704}={}){let n=Nc(e),r=Mc(t),i=(e,t)=>e+(t-e)*r(),a={props:[],crowd:[],banners:[],stickers:[],signals:[],posts:[],parts:[],gates:[],platforms:[],overhead:null},o=[],s=(e,t)=>o.every(r=>{let i=Math.abs((e-r.s+n.length*1.5)%n.length-n.length/2);return n.length/2-i>r.r+t}),c=(e,t)=>{for(let r=-t;r<=t;r+=t/2){let t=n.at(e+r);if(t.elevated||t.curvature>.14)return!1}return!0},l=(e,t)=>({x:e.wall[0]+e.nx*(Dc.wallOuterM+t),z:e.wall[2]+e.nz*(Dc.wallOuterM+t)}),u=({r:e,off:t,straightSpan:r=0,tries:a=90,sMin:u=6,sMax:d=n.length-4})=>{for(let f=0;f<a;f++){let a=i(u,d),f=n.at(a);if(f.elevated||!s(a,e)||r&&!c(a,r))continue;let p=typeof t==`number`?t:i(t[0],t[1]),m=l(f,p);if(!(n.laneClearance(m.x,m.z)<Dc.laneMarginM+.05))return o.push({s:a,r:e}),{s:a,q:f,offset:p,x:m.x,y:f.ground,z:m.z,yaw:Math.atan2(-f.nx,-f.nz),rise:Math.max(0,f.wall[1]-f.ground)}}return null},d=(e,t,n)=>(t&&e.push({...n,x:t.x,y:t.y,z:t.z,yaw:t.yaw,s:t.s,offset:t.offset}),t),f=n.at(1.1);a.overhead={s:1.1,x:f.center[0],y:f.center[1]-.004,z:f.center[2],yaw:Math.atan2(-f.tx,-f.tz),width:(f.half+.24)*2+.3},o.push({s:1.1,r:1.2});let p=(n.length-16)/8;for(let e=0;e<8;e++){let t=8+e*p,o=u({r:2,off:.2,straightSpan:.9,sMin:t,sMax:t+p-1,tries:400})??u({r:2,off:.2,straightSpan:.9,sMin:8,sMax:n.length-8,tries:600});if(!o)continue;let s=o.q,c=s.wall[1]+i(.9,1.1),l=s.left[0]-s.nx*.03,d=s.left[2]-s.nz*.03,f=[o.x,c,o.z],m=[l,c,d],h=s.left[1]+.3;a.posts.push({x:o.x,y:s.ground,z:o.z,h:c-s.ground,gate:!0}),a.posts.push({x:l,y:h,z:d,h:c-h,gate:!0,median:!0});let g=e=>[f[0]+(m[0]-f[0])*e,c+.07*Math.sin(Math.PI*e),f[2]+(m[2]-f[2])*e];for(let e=0;e<10;e++){let t=g(e/10),n=g((e+1)/10),r=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]);a.parts.push({x:(t[0]+n[0])/2,y:(t[1]+n[1])/2,z:(t[2]+n[2])/2,dir:[n[0]-t[0],n[1]-t[1],n[2]-t[2]],sx:.022,sy:.022,sz:r+.004,color:e%2?16765503:15087942})}let _=Math.min(1.1,s.half*2*.85),v=_*.22;a.banners.push({text:(e*3+1)%Oc.length,x:(f[0]+m[0])/2,y:c-.04-v,z:(f[2]+m[2])/2,yaw:Math.atan2(-s.tx,-s.tz),s:s.s,offset:0,w:_,h:v,bottom:0,gate:!0,tangent:null,sway:r()*6.28}),a.gates.push({s:s.s,top:c,rightPost:[o.x,o.z]})}let m=(e,t,n)=>{for(let r=0;r<t;r++){let t=u(n);t&&d(a.props,t,{model:e,rise:t.rise,height:n.height+t.rise})}},h=(e,t)=>u({r:t,off:.3,sMin:e,sMax:e+14,straightSpan:t}),g=h(n.length-14,1.4)??h(8,1.4);g&&d(a.props,g,{model:`grandStandCovered`,rise:g.rise,height:.5+g.rise}),m(`grandStand`,3,{r:1.2,off:.3,straightSpan:1.4,height:.45}),m(`grandStandCovered`,1,{r:1.2,off:.3,straightSpan:1.4,height:.5}),m(`tent`,3,{r:1,off:.3,straightSpan:.9,height:.4}),m(`billboard`,3,{r:.8,off:[.25,.45],straightSpan:.9,height:.55}),m(`billboardLow`,2,{r:.8,off:[.25,.45],straightSpan:.9,height:.45});for(let e=0;e<6;e++){let t=u({r:.5,off:[.16,.24]});t&&d(a.props,t,{model:e%2?`bannerTowerGreen`:`bannerTowerRed`,rise:t.rise,height:t.rise+i(.95,1.1)})}for(let e=0;e<18;e++){let t=u({r:.3,off:[.16,.24],tries:120});t&&d(a.props,t,{model:[`flagCheckers`,`flagRed`,`flagGreen`][e%3],rise:t.rise,height:t.rise+i(.9,1.1)})}for(let e=0;e<12;e++){let e=u({r:.15,off:[.15,.24],tries:120});e&&d(a.props,e,{model:`pylon`,rise:e.rise,height:.17})}a.props.push(...[-1,1].map(e=>{let t=n.at(.2),r=.2,i=Math.max(0,t.wall[1]-t.ground);return{model:e<0?`lightRedDouble`:`lightRed`,x:t.wall[0]+t.nx*(Dc.wallOuterM+r)+t.tx*e*.5,y:t.ground,z:t.wall[2]+t.nz*(Dc.wallOuterM+r)+t.tz*e*.5,yaw:Math.atan2(-t.nx,-t.nz),s:t.s,offset:r,rise:i,height:.45+i}}));for(let e=0;e<22;e++){let t=u({r:.5,off:.16,straightSpan:.5});if(!t)continue;let n={text:e%Oc.length,x:t.x,y:t.q.wall[1],z:t.z,yaw:t.yaw,s:t.s,offset:t.offset,w:.7,h:.17,bottom:i(.62,.8),tangent:[t.q.tx,t.q.tz],sway:r()*6.28};a.banners.push(n);for(let e of[-1,1])a.posts.push({x:n.x+n.tangent[0]*e*(n.w/2+.01),y:t.q.ground,z:n.z+n.tangent[1]*e*(n.w/2+.01),h:t.q.wall[1]-t.q.ground+n.bottom+n.h+.03})}for(let e of a.props.filter(e=>e.model.startsWith(`grandStand`)).slice(0,3))a.banners.push({text:a.banners.length%Oc.length,x:e.x,y:e.y+(e.rise??0),z:e.z,yaw:e.yaw,s:e.s,offset:e.offset,w:.44,h:.11,bottom:.02,frontOf:!0,tangent:null,sway:r()*6.28});a.banners.push({text:0,x:a.overhead.x,y:a.overhead.y+.46,z:a.overhead.z,yaw:a.overhead.yaw,s:1.1,offset:0,w:Math.min(1.1,a.overhead.width*.8),h:.17,bottom:0,onGantry:!0,tangent:null,sway:0});let _=0,v=(e,t,n,o,s,c)=>{a.crowd.push({x:e,y:t,z:n,yaw:o,s,offset:c,height:i(.25,.32),color:jc[Math.floor(r()*jc.length)],clip:[`Dance_Loop`,`Interact`,`Idle_Talking_Loop`,`Dance_Loop`,`Idle_Loop`][_%5],hop:_%5==4,phase:r(),speed:i(.85,1.2)}),_++};for(let e=0;e<6;e++){let e=u({r:.55,off:.38,straightSpan:.6,tries:200});if(!e)continue;let t=e.q,n=Math.cos(e.yaw),r=-Math.sin(e.yaw),o=t.wall[1]+.62,s=(t,i)=>[e.x+n*t+Math.sin(e.yaw)*i,e.z+r*t+Math.cos(e.yaw)*i],c=(t,n,r,i,o,c,l)=>{let[u,d]=s(t,r);a.parts.push({x:u,y:n,z:d,yaw:e.yaw,sx:i,sy:o,sz:c,color:l})};c(0,o-.015,0,.84,.03,.34,11895642);for(let e of[-.38,.38])for(let n of[-.14,.14])c(e,(t.ground+o-.03)/2,n,.03,o-.03-t.ground,.03,4937059);c(0,o+.075,.16,.84,.014,.014,16765503);for(let e of[-.41,0,.41])c(e,o+.04,.16,.014,.08,.014,16765503);a.platforms.push({s:e.s,x:e.x,z:e.z,deckY:o});for(let t=0;t<4;t++){let[n,r]=s(-.27+t*.18,-.03);v(n,o+.001,r,e.yaw+i(-.3,.3),e.s,e.offset)}}for(let e of a.props.filter(e=>e.model.startsWith(`grandStand`)).slice(0,2)){let t=Math.cos(e.yaw),n=-Math.sin(e.yaw);for(let r=-1;r<=1;r++)v(e.x+t*r*.11,e.y+e.rise+(e.height-e.rise)*.6,e.z+n*r*.11,e.yaw,e.s,e.offset)}for(let e=0;e<5;e++){let t=u({r:.4,off:[.2,.4],straightSpan:.5});t&&d(a.signals,t,{lean:e===2?.38:0,dead:Math.floor(r()*3),seed:r()*100,rise:t.rise,period:[i(.6,2.4),i(.6,2.4),i(.6,2.4)]})}for(let e=0;a.stickers.length<96&&e<4e3;e++){let e=i(2,n.length-2),t=n.at(e);if(t.curvature>.2)continue;let r=a.stickers.length%3==2?`median`:`outer`;if(r===`median`&&t.elevated)continue;let o=r===`outer`?t.wall:t.left,s=r===`outer`?[-t.nx,-t.nz]:[t.nx,t.nz],c=a.stickers.length%Ac,l=i(.12,.2);a.stickers.some(e=>e.side===r&&Math.hypot(e.x-o[0],e.z-o[2])<.3)||a.stickers.push({decal:c,size:l,side:r,rect:[3,5,6,9].includes(c),x:o[0]+s[0]*Dc.stickerLiftM,y:o[1]+l/2+.005,z:o[2]+s[1]*Dc.stickerLiftM,yaw:Math.atan2(s[0],s[1]),roll:i(-.35,.35),s:e})}return a}function Fc(e,t){if(typeof document>`u`)return null;let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function Ic(e,t){if(!e)return null;let n=new gt(e);return n.colorSpace=y,n.anisotropy=4,t?.add(n),n}function Lc(e){let t=Fc(512,128);if(!t)return null;let n=t.getContext(`2d`),[r,i]=kc[e],a=n.createLinearGradient(0,0,512,128);a.addColorStop(0,r),a.addColorStop(1,`#ffffff`),n.fillStyle=r,n.fillRect(0,0,512,128),n.fillStyle=`rgba(255,255,255,.18)`;for(let e=-128;e<512;e+=64)n.beginPath(),n.moveTo(e,128),n.lineTo(e+64,0),n.lineTo(e+96,0),n.lineTo(e+32,128),n.fill();n.lineWidth=8,n.strokeStyle=i,n.strokeRect(6,6,500,116),n.textAlign=`center`,n.textBaseline=`middle`;let o=74;for(n.font=`900 ${o}px "Arial Black", Impact, sans-serif`;n.measureText(Oc[e]).width>450&&o>20;)o-=4,n.font=`900 ${o}px "Arial Black", Impact, sans-serif`;return n.lineJoin=`round`,n.lineWidth=12,n.strokeStyle=`#1b1030`,n.strokeText(Oc[e],256,68),n.fillStyle=i,n.fillText(Oc[e],256,68),t}function Rc(e,t,n,r,i,a=5){e.beginPath();for(let o=0;o<a*2;o++){let s=o%2?i:r,c=-Math.PI/2+o*Math.PI/a;e.lineTo(t+Math.cos(c)*s,n+Math.sin(c)*s)}e.closePath()}function zc(e,t,n,r,i){e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n),e.lineTo(t+r,n+i*.55),e.quadraticCurveTo(t+r,n+i*.9,t+r/2,n+i),e.quadraticCurveTo(t,n+i*.9,t,n+i*.55),e.closePath()}function Bc(e){let t=Fc([3,5,6,9].includes(e)?256:192,192);if(!t)return null;let n=t.getContext(`2d`),r=t.width;t.height,n.textAlign=`center`,n.textBaseline=`middle`;let i=(e,t,i,a=`#fff`,o=`#1b1030`)=>{n.font=`900 ${i}px "Arial Black", Impact, sans-serif`,n.lineJoin=`round`,n.lineWidth=i/5,n.strokeStyle=o,n.strokeText(e,r/2,t),n.fillStyle=a,n.fillText(e,r/2,t)},a=(e=8)=>{n.lineWidth=e,n.strokeStyle=`#fff`,n.stroke(),n.lineWidth=3,n.strokeStyle=`#1b1030`,n.stroke()};switch(e){case 0:n.fillStyle=`#e63946`,n.beginPath(),n.arc(96,96,88,0,7),n.fill(),a(),i(`GP`,72,56),i(`07`,128,62,`#ffd23f`);break;case 1:n.fillStyle=`#ffd23f`,Rc(n,96,100,92,40),n.fill(),a(7),i(`1ST`,104,44,`#e63946`,`#fff`);break;case 2:n.fillStyle=`#1d4ed8`,zc(n,14,8,164,176),n.fill(),a(),i(`RACE`,70,38),i(`CLUB`,112,38,`#ffd23f`);break;case 3:n.fillStyle=`#fff`,n.fillRect(8,24,r-16,144);for(let e=0;e<6;e++)for(let t=0;t<10;t++)(t+e)%2&&(n.fillStyle=`#111`,n.fillRect(8+t*24,24+e*24,24,24));n.beginPath(),n.rect(8,24,r-16,144),a(8);break;case 4:n.fillStyle=`#06d6a0`,n.beginPath(),n.arc(96,96,88,0,7),n.fill(),a(),i(`TURBO`,96,38,`#fff`);break;case 5:n.fillStyle=`#ff7b00`,n.fillRect(6,40,r-12,112);for(let e=-80;e<r;e+=44)n.fillStyle=`#ffd23f`,n.beginPath(),n.moveTo(e,152),n.lineTo(e+24,152),n.lineTo(e+70,40),n.lineTo(e+46,40),n.fill();n.beginPath(),n.rect(6,40,r-12,112),a(),i(`NO.1`,96,64);break;case 6:n.fillStyle=`#7209b7`,zc(n,14,8,164,176),n.fill(),a(),i(`FAST`,70,40),i(`88`,124,66,`#ffd23f`);break;case 7:n.save(),n.beginPath(),n.arc(96,96,88,0,7),n.clip(),n.fillStyle=`#1e88e5`,n.fillRect(0,0,192,64),n.fillStyle=`#fff`,n.fillRect(0,64,192,64),n.fillStyle=`#e53935`,n.fillRect(0,128,192,64),n.restore(),n.beginPath(),n.arc(96,96,88,0,7),a();break;case 8:n.fillStyle=`#00b4d8`,Rc(n,96,100,92,52,6),n.fill(),a(7),i(`99`,100,56,`#fff`);break;default:n.fillStyle=`#111827`,n.fillRect(6,52,r-12,88),n.beginPath(),n.rect(6,52,r-12,88),a(),i(`SPEED`,82,38,`#ffd23f`),i(`KING`,118,30,`#fff`,`#111827`)}return t}var Vc=class{constructor({course:e,root:t,loadAssets:n=typeof document<`u`,baseUrl:r}){this.course=e,this.root=new w,this.root.name=`D37.4 decor (visual only, no colliders)`,t?.add(this.root),this.plan=Pc(e),this.disposed=!1,this.clock=0,this.geometries=new Set,this.materials=new Set,this.textures=new Set,this.mixers=[],this.crowdActors=[],this.models={},this.loaded=!1,this._d=new ce,this.counts={props:this.plan.props.length,crowd:this.plan.crowd.length,banners:this.plan.banners.length,stickers:this.plan.stickers.length,signals:this.plan.signals.length},this.buildBanners(),this.buildStickers(),this.buildSignals(),n&&this.load(r).catch(e=>console.warn(`decor assets failed`,e))}mat(e){return this.materials.add(e),e}geo(e){return this.geometries.add(e),e}buildBanners(){let{banners:e,posts:t}=this.plan,n=this.geo(new oe(1,1,8,1));this.bannerMeshes=[];for(let t=0;t<Oc.length;t++){let r=e.filter(e=>e.text===t);if(!r.length)continue;let i=Ic(Lc(t),this.textures),a=new yt(n,this.mat(new jt({map:i,color:i?16777215:16763955,side:2})),r.length);a.name=`Banner ${Oc[t]}`,a.frustumCulled=!1,a.instanceMatrix.setUsage(M),a.userData.list=r,this.bannerMeshes.push(a),this.root.add(a)}let r=this.geo(new at(1,1,1)),i=[];for(let e of t)i.push({x:e.x,y:e.y+e.h/2,z:e.z,yaw:0,sx:.014,sy:e.h,sz:.014,color:e.gate?15331058:10135218});i.push(...this.plan.parts);let a=new yt(r,this.mat(new ye({color:16777215,roughness:.6,metalness:.2})),Math.max(1,i.length));a.name=`Banner posts, gate beams and viewing platforms`;let o=new he,s=new U(0,0,1),c=new U,l=new I;i.forEach((e,t)=>{let n=this._d;n.position.set(e.x,e.y,e.z),e.dir?(c.set(...e.dir).normalize(),n.quaternion.copy(o.setFromUnitVectors(s,c))):n.rotation.set(0,e.yaw||0,0),n.scale.set(e.sx,e.sy,e.sz),n.updateMatrix(),a.setMatrixAt(t,n.matrix),a.setColorAt(t,l.set(e.color))}),a.count=i.length,a.frustumCulled=!1,this.root.add(a),this.updateBanners(0)}updateBanners(e){for(let t of this.bannerMeshes)t.userData.list.forEach((n,r)=>{let i=this._d,a=Math.sin(e*2.1+n.sway)*.05+Math.sin(e*5.3+n.sway*2)*.015;i.position.set(n.x,n.y+n.bottom+n.h/2+(n.onGantry,0),n.z),i.rotation.set(Math.sin(e*1.7+n.sway)*.04,n.yaw+Math.PI+a,0,`YXZ`),i.rotation.y=n.yaw+a,i.scale.set(n.w,n.h,1),i.updateMatrix(),t.setMatrixAt(r,i.matrix)}),t.instanceMatrix.needsUpdate=!0}buildStickers(){let e=this.geo(new oe(1,1));this.stickerMeshes=[];for(let t=0;t<Ac;t++){let n=this.plan.stickers.filter(e=>e.decal===t);if(!n.length)continue;let r=Bc(t),i=Ic(r,this.textures),a=this.mat(new jt({map:i,color:i?16777215:16765503,transparent:!0,alphaTest:.05,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),o=new yt(e,a,n.length);o.name=`Sticker decal ${t}`,o.renderOrder=5,n.forEach((e,t)=>{let n=r?r.width/r.height:1,i=this._d;i.position.set(e.x,e.y,e.z),i.rotation.set(0,e.yaw,0),i.rotateZ(e.roll),i.scale.set(e.size*n*(e.rect?.8:1),e.size,1),i.updateMatrix(),o.setMatrixAt(t,i.matrix)}),o.instanceMatrix.needsUpdate=!0,o.frustumCulled=!1,this.root.add(o),this.stickerMeshes.push(o)}}buildSignals(){let e=this.plan.signals,t=this.geo(new at(1,1,1)),n=this.geo(new S(1,10,8)),r=new yt(t,this.mat(new ye({color:4937059,roughness:.7})),e.length*2);r.name=`Broken traffic light posts and housings`,this.lamps=new yt(n,this.mat(new jt({color:16777215})),e.length*3),this.lamps.name=`Broken traffic light lamps`,this.lamps.frustumCulled=!1,this.lampData=[];let i=new Je,a=new Je,o=this._d;e.forEach((e,t)=>{let n=new ce;n.position.set(e.x,e.y+(e.rise??0),e.z),n.rotation.set(0,e.yaw,e.lean),n.updateMatrix(),i.copy(n.matrix);let s=(e,t,n,r)=>{o.position.set(...n),o.rotation.set(0,0,0),o.scale.set(...r),o.updateMatrix(),a.multiplyMatrices(i,o.matrix),e.setMatrixAt(t,a)};s(r,t*2,[0,.17,0],[.014,.34,.014]),s(r,t*2+1,[0,.41,0],[.07,.17,.045]);for(let n=0;n<3;n++)s(this.lamps,t*3+n,[0,.47-n*.052,.03],[.018,.018,.012]),this.lampData.push({dead:e.dead===n,period:e.period[n],seed:e.seed+n*7.3,color:[16724016,16761856,3530859][n]})}),r.instanceMatrix.needsUpdate=!0,this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor=new A(new Float32Array(e.length*9),3),this.lamps.instanceMatrix.needsUpdate=!0,this.lampSlot=[...this.lampData],this.root.add(r,this.lamps),this.updateLamps(0)}updateLamps(e){let t=new I;this.lampData.forEach((n,r)=>{let i=!n.dead&&Math.sin(e*(3.1/n.period)+n.seed)+Math.sin(e*7.7+n.seed*1.9)>-.35&&Math.sin(e*1.3+n.seed*3.1)>-.7;t.set(n.color),i||t.multiplyScalar(.07),this.lamps.setColorAt(r,t)}),this.lamps.instanceColor.needsUpdate=!0}async load(e){let[{GLTFLoader:t},{clone:n}]=await Promise.all([Ec(()=>Promise.resolve().then(()=>Ra),void 0,import.meta.url),Ec(()=>import(`./SkeletonUtils-B5H_jSZe.js`).then(e=>e.t),__vite__mapDeps([0,1]),import.meta.url)]);if(this.disposed)return;let r=e??new URL(`./assets/props/`,document.baseURI).href,i=new t,a=[...new Set(this.plan.props.map(e=>e.model).concat(this.plan.overhead?[`overhead`]:[]))],[o,...s]=await Promise.all([i.loadAsync(`${r}crowd/spectator.glb`).catch(()=>null),...a.map(e=>i.loadAsync(`${r}racing/${e}.glb`).then(t=>[e,t]).catch(()=>null))]);if(!this.disposed){for(let e of s)e&&this.addProps(e[0],e[1]);o&&this.addCrowd(o,n),this.loaded=!0}}addProps(e,t){let n=this.plan.props.filter(t=>t.model===e);if(e===`overhead`&&n.push({...this.plan.overhead,model:`overhead`,gantry:!0}),!n.length)return;let r=t.scene;r.updateMatrixWorld(!0);let i=new Le().setFromObject(r),a=i.getSize(new U),o=i.getCenter(new U),s=new Je().makeTranslation(-o.x,-i.min.y,-o.z),c=[];r.traverse(e=>{e.isMesh&&c.push(e)});let l=n.length,u=new Je,d=new Je,f=new Je;for(let t of c){let r=t.material;if(e.startsWith(`billboard`)&&r.map){let e=Ic(Lc(3),this.textures);e&&(r=r.clone(),r.map=e,r.color.set(16777215))}let i=new yt(t.geometry,r,l);i.name=`Decor ${e}/${t.name}`,this.geometries.add(t.geometry),(Array.isArray(r)?r:[r]).forEach(e=>this.materials.add(e)),f.multiplyMatrices(s,t.matrixWorld),n.forEach((t,n)=>{let r=t.gantry?t.width/a.x:(t.height??a.y)/a.y,o=this._d;o.position.set(t.x,t.y,t.z),o.rotation.set(0,t.yaw+(Hc[e]??0),0),o.scale.setScalar(r),o.updateMatrix(),d.copy(o.matrix),u.multiplyMatrices(d,f),i.setMatrixAt(n,u)}),i.instanceMatrix.needsUpdate=!0,i.frustumCulled=!1,this.root.add(i)}}addCrowd(e,t){let n=Object.fromEntries(e.animations.map(e=>[e.name,e]));e.scene.updateMatrixWorld(!0);let r=new Le().setFromObject(e.scene),i=r.getSize(new U).y||1.8,a=new Map;for(let o of this.plan.crowd){let s=t(e.scene),c=new w;s.traverse(e=>{if(e.isMesh&&(e.frustumCulled=!1,e.castShadow=!1,e.material?.name===`M_Main`)){if(!a.has(o.color)){let t=e.material.clone();t.color.set(o.color),this.mat(t),a.set(o.color,t)}e.material=a.get(o.color)}});let l=o.height/i;s.scale.setScalar(l),s.position.y=-r.min.y*l,c.add(s),c.position.set(o.x,o.y,o.z),c.rotation.y=o.yaw,this.root.add(c);let u=new R(s),d=n[o.clip]??n.Idle_Loop;if(d){let e=u.clipAction(d);e.timeScale=o.speed,e.play(),u.setTime(o.phase*d.duration)}this.mixers.push(u),this.crowdActors.push({holder:c,base:o.y,hop:o.hop,phase:o.phase*6.28})}}update(e){if(!this.disposed){if(this.clock+=Number.isFinite(e)&&e>0?Math.min(e,.1):0,this.updateBanners(this.clock),this._lampAcc=(this._lampAcc??0)+e,this._lampAcc>.08&&(this._lampAcc=0,this.updateLamps(this.clock)),this._mixAcc=(this._mixAcc??0)+e,this._mixAcc>=1/30){for(let e of this.mixers)e.update(this._mixAcc);this._mixAcc=0}for(let e of this.crowdActors)e.hop&&(e.holder.position.y=e.base+Math.abs(Math.sin(this.clock*5.5+e.phase))*.025)}}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.mixers)e.stopAllAction(),e.uncacheRoot(e.getRoot());this.root.traverse(e=>{e.skeleton?.dispose?.()}),this.root.removeFromParent();for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();for(let e of this.textures)e.dispose();this.root.clear(),this.mixers.length=0,this.crowdActors.length=0}}},Hc={grandStand:0,grandStandCovered:0,tent:0,billboard:0,billboardLow:0,overhead:0},Uc=new U(0,1,0),Wc=e=>new U(e[0],e[1],e[2]);function Gc(e,t,n){let r=new V;return r.setAttribute(`position`,new te(e,3)),t&&r.setIndex(t),n&&r.setAttribute(`color`,new te(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),r}function Kc(e,t,n,{lower:r=0,upper:i=0,includeTop:a=!0}={}){let o=[],s=[],c=e.length;for(let a=0;a<c;a++){let s=e[a],c=t[a],l=typeof n==`number`?n:n[a];o.push(s[0],s[1]+i,s[2],c[0],c[1]+i,c[2],s[0],l+r,s[2],c[0],l+r,c[2])}let l=e[0],u=e[1],d=t[1],f=(u[2]-l[2])*(d[0]-l[0])-(u[0]-l[0])*(d[2]-l[2])>0,p=(e,t,n,r)=>f?s.push(e,t,n,e,n,r):s.push(e,n,t,e,r,n);for(let e=0;e<c;e++){let t=e*4,n=(e+1)%c*4;a&&p(t,n,n+1,t+1),p(t+2,n+2,n,t),p(t+1,n+1,n+3,t+3),p(t+2,t+3,n+3,n+2)}return Gc(o,s)}function qc(){return Gc([[-.045,.003,.22],[.045,.003,.22],[.045,.003,-.02],[.16,.003,-.02],[0,.003,-.25],[-.16,.003,-.02],[-.045,.003,-.02]].flat(),[0,1,2,0,2,6,6,2,3,6,3,4,6,4,5])}function Jc(){let e;if(typeof document<`u`){e=document.createElement(`canvas`),e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#c9e1df`,t.fillRect(0,0,64,64),t.strokeStyle=`#315862`,t.lineWidth=3,t.beginPath();for(let e=0;e<=64;e+=16)t.moveTo(e,0),t.lineTo(e,64),t.moveTo(0,e),t.lineTo(64,e);t.stroke()}else{let t=new Uint8Array(16384);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=n%16<3||e%16<3,i=(e*64+n)*4;t.set(r?[49,88,98,255]:[201,225,223,255],i)}e={width:64,height:64,data:t}}let t=new gt(e);return t.colorSpace=y,t.wrapS=t.wrapT=N,t}var Yc=class{constructor({scene:e,RAPIER:t,world:n,course:r,...i}){let a=r?.raceTrack;if(!a||a.schemaVersion!==1||!Array.isArray(a.leftBoundary)||a.leftBoundary.length!==r.points.length||a.rightBoundary?.length!==r.points.length)throw Error(`RaceTrack requires raceTrack schemaVersion 1 and matching boundary arrays`);this.scene=e,this.world=n,this.RAPIER=t,this.course=r,this.data=a,this.root=new w,this.root.name=`Physical Bistro street circuit`,this.clock=0,this.disposed=!1,this.geometries=new Set,this.materials=new Set,this.textures=new Set,this.colliders=[],this._dummy=new ce,this._matrix=new Je,this._color=new I,this.arcs=a.arcDistances,this.length=this.arcs.at(-1),this.body=n.createRigidBody(t.RigidBodyDesc.fixed()),this.body.userData={kind:`race-track`,schemaVersion:1};let o=this.material({color:3752523,roughness:.96,metalness:.03}),s=this.material({color:8558242,roughness:.48,metalness:.52}),c=Jc();this.textures.add(c);let l=this.material({color:8830402,map:c,roughness:.52,metalness:.12,transparent:!0,opacity:.35,depthWrite:!1,side:2}),u=this.material({color:16777215,roughness:.85}),d=this.material({color:16766046,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=this.material({color:13947071,roughness:.8});for(let e of[s,l,u,f])Na(e);let p=r.points.map((e,t)=>(a.elevatedSpans??[]).some(e=>t>=e.startIndex&&this.arcs[t]<=(e.descentEndArcM??e.endArcM))?e[1]-.04:a.pavementBottoms?.[t]??Math.min(e[1]-.035,a.sourceGround?.[t]?.[0]??e[1]-.06));this.mesh(Kc(a.leftBoundary,a.rightBoundary,p),o,`Raised asphalt with visible side faces`,!0);let m=r.points.length;this.tangents=r.points.map((e,t)=>{let n=r.points[(t-1+m)%m],i=r.points[(t+1)%m];return new U(i[0]-n[0],0,i[2]-n[2]).normalize()}),this.createBarriers(s,l,u);let h=(a.pillars??[]).map(e=>({position:Wc(e.position).addScaledVector(Uc,e.height/2),scale:[e.width,e.height,e.depth]}));this.instances(new at(1,1,1),f,h,`Physical elevated road support pillars`);for(let e of h)this.boxCollider(e,`track-pillar`);let g=(a.pillars??[]).map(e=>{let t=this.sample(e.arcM).index,n=(t+1)%m,r=(e.arcM-this.arcs[t])/(this.arcs[t+1]-this.arcs[t]),i=Wc(e.position),o=[`leftBoundary`,`rightBoundary`].map(e=>Wc(a[e][t]).lerp(Wc(a[e][n]),r)).sort((e,t)=>e.distanceToSquared(i)-t.distanceToSquared(i))[0],s=i.x-o.x,c=i.z-o.z;return{position:i.clone().lerp(o,.5).setY(e.position[1]+e.height+.02),yaw:Math.atan2(s,c),scale:[e.width,.04,Math.hypot(s,c)+e.depth]}});this.instances(new at(1,1,1),f,g,`Physical slab seats joining retained support pillars`);for(let e of g)this.boxCollider(e,`track-support-seat`);let _=[];for(let e=2.5;e<this.length;e+=5)_.push(this.sample(e));this.instances(qc(),d,_.map(e=>({position:e.position,yaw:e.yaw,scale:[1,1,1]})),`Forward arrows at 5 metre intervals`),this.createStart(f,s),this.createBoards(f),this.createFlags(s),this.createPickups(),this.decor=i.decor===!1?null:new Vc({course:r,root:this.root,loadAssets:i.decorAssets}),e&&e.add(this.root)}material(e,t=!1){let n=t?new jt(e):new ye(e);return this.materials.add(n),n}boxCollider(e,t,n={}){let[r,i,a]=e.scale,o=e.quaternion??new he().setFromAxisAngle(Uc,e.yaw??0),s=this.world.createCollider(this.RAPIER.ColliderDesc.cuboid(r/2,i/2,a/2).setTranslation(e.position.x,e.position.y,e.position.z).setRotation(o).setFriction(.28).setRestitution(0),this.body);return s.userData={kind:t,...n},this.colliders.push(s),s}createBarriers(e,t,n){let r=this.course.points.length,i=[],a=[],o=[],s=[],c=[],l=new at(1,1,1);for(let[e,t,n,l]of[[`leftBoundary`,-1,this.data.barrier.insideWidth,.3],[`rightBoundary`,1,this.data.barrier.outsideWidth,.6]]){let u=this.data[e].map((e,r)=>Wc(e).add(new U(-this.tangents[r].z,0,this.tangents[r].x).multiplyScalar(t*n/2)));for(let t=0;t<r;t++){let c=(this.data.elevatedSpans??[]).some(e=>t>=e.startIndex&&this.arcs[t]<=(e.descentEndArcM??e.endArcM)),d=e===`rightBoundary`||c,f=d?.6:l,p=u[t],m=u[(t+1)%r],h=m.clone().sub(p),g=h.length();h.normalize();let _=new U().crossVectors(Uc,h).normalize(),v=new U().crossVectors(h,_).normalize(),y=new he().setFromRotationMatrix(new Je().makeBasis(_,v,h)),b=p.clone().lerp(m,.5),x=(e,t)=>({position:b.clone().addScaledVector(v,e+t/2),quaternion:y,scale:[n,t,g+.02]}),S=x(0,f);this.boxCollider(S,`track-barrier`,{side:e,index:t,height:f,wallRole:d?`outside`:`median`,overlapM:.02}),d?(a.push({...x(0,.18),color:Math.floor(this.arcs[t]/.55)%2?14243398:13947071}),o.push(x(.18,.42)),s.push(x(.582,.018))):i.push({...S,color:Math.floor(this.arcs[t]/.55)%2?14243398:13947071})}for(let t=0;t<this.length;t+=1.2){let i=0;for(;i<r-1&&this.arcs[i+1]<=t;)i++;if(e===`leftBoundary`&&!(this.data.elevatedSpans??[]).some(e=>i>=e.startIndex&&this.arcs[i]<=(e.descentEndArcM??e.endArcM)))continue;let a=(t-this.arcs[i])/(this.arcs[i+1]-this.arcs[i]);c.push({position:u[i].clone().lerp(u[(i+1)%r],a).addScaledVector(Uc,.3),yaw:Math.atan2(-this.tangents[i].x,-this.tangents[i].z),scale:[n,.6,.024]})}}this.instances(l,n,i,`Opaque 300mm physical median`),this.instances(l,n,a,`Opaque 180mm outside wall bases`),this.instances(l,t,o,`Transparent 420mm grid safety panels`),this.instances(l,e,s,`Visible safety screen top rails`),this.instances(l,e,c,`Visible safety screen upright posts at 1.2m`)}mesh(e,t,n,r=!1){this.geometries.add(e);let i=new L(e,t);if(i.name=n,i.receiveShadow=!0,i.castShadow=!1,this.root.add(i),r){let t=new Float32Array(e.getAttribute(`position`).array),r=new Uint32Array(e.index.array),i=this.world.createCollider(this.RAPIER.ColliderDesc.trimesh(t,r).setFriction(.28).setRestitution(0),this.body);i.userData={kind:n.includes(`asphalt`)?`track-floor`:`track-barrier`,name:n},this.colliders.push(i)}return i}instances(e,t,n,r){this.geometries.add(e);let i=new yt(e,t,n.length);return i.name=r,n.forEach((e,t)=>{this._dummy.position.copy(e.position),e.quaternion?this._dummy.quaternion.copy(e.quaternion):this._dummy.rotation.set(0,e.yaw||0,0),this._dummy.scale.set(...e.scale||[1,1,1]),this._dummy.updateMatrix(),i.setMatrixAt(t,this._dummy.matrix),e.color!==void 0&&i.setColorAt(t,this._color.set(e.color))}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.computeBoundingSphere(),this.root.add(i),i}sample(e){let t=(e%this.length+this.length)%this.length,n=0,r=this.arcs.length-1;for(;r-n>1;){let e=n+r>>1;this.arcs[e]<=t?n=e:r=e}let i=this.course.points[n],a=this.course.points[(n+1)%this.course.points.length],o=(t-this.arcs[n])/(this.arcs[n+1]-this.arcs[n]),s=Wc(i).lerp(Wc(a),o),c=Wc(a).sub(Wc(i));c.y=0,c.normalize();let l=new U(-c.z,0,c.x),u=this.data.laneWidths?this.data.laneWidths[n]+(this.data.laneWidths[(n+1)%this.course.points.length]-this.data.laneWidths[n])*o:this.data.laneWidth??this.course.halfWidth*2;return{position:s,tangent:c,right:l,yaw:Math.atan2(-c.x,-c.z),index:n,width:u}}createStart(e,t){let n=this.sample(0),r=[];for(let e=0;e<2;e++)for(let t=0;t<8;t++){let i=n.position.clone().addScaledVector(n.right,-n.width/2+(t+.5)*n.width/8).addScaledVector(n.tangent,(e-.5)*.13);i.y+=.004,r.push({position:i,yaw:n.yaw,scale:[n.width/8,.004,.13],color:(e+t)%2?2435632:16773586})}let i=this.material({color:16777215,roughness:.9});this.instances(new at(1,1,1),i,r,`Start finish checker stripe`);let a=[-1,1].map(e=>({position:n.position.clone().addScaledVector(n.right,e*(n.width/2+.24)).addScaledVector(Uc,.46),yaw:n.yaw,scale:[.045,.92,.045]}));this.instances(new at(1,1,1),t,a,`Start arch outside track barriers`);let o=this.material({color:15907134,roughness:.75});this.instances(new at(1,1,1),o,[{position:n.position.clone().addScaledVector(Uc,.94),yaw:n.yaw,scale:[n.width+.52,.16,.045]}],`Golden festival start arch`);let s=[];for(let e=0;e<9;e++)s.push({position:n.position.clone().addScaledVector(n.right,(e-4)*.145).addScaledVector(Uc,.91),yaw:n.yaw,scale:[.08,.08,.055],color:e%2?14243398:13947071});this.instances(new zt(.5,1,3),i,s,`Start arch pennants`)}createBoards(e){let t=[];for(let e=2;e<this.course.points.length-2;e++)this.data.curvatures[e]>.24&&this.data.curvatures[e]>=this.data.curvatures[e-1]&&this.data.curvatures[e]>=this.data.curvatures[e+1]&&(!t.length||this.arcs[e]-t.at(-1)>7)&&t.push(this.arcs[e]);let n=[],r=[],i=[];for(let e of t){let t=this.sample(e-2),a=this.sample(e+.6).tangent.clone().cross(this.sample(e-.6).tangent).y,o=t.position.clone().addScaledVector(t.right,t.width/2+.22).addScaledVector(Uc,.3);n.push({position:o,yaw:t.yaw,scale:[.28,.18,.035]}),i.push({position:o.clone().addScaledVector(Uc,-.15),yaw:t.yaw,scale:[.025,.3,.025]});let s=o.clone().addScaledVector(t.tangent,-.021);r.push({position:s,yaw:t.yaw,scale:[a<0?1:-1,1,1]})}this.instances(new at(1,1,1),e,n,`Corner warning boards before bends`),this.instances(new at(1,1,1),e,i,`Corner board posts outside lane`);let a=this.material({color:14243398,roughness:.8,side:2}),o=new Ut;o.moveTo(.045,.065),o.lineTo(-.055,0),o.lineTo(.045,-.065),o.lineTo(.075,-.035),o.lineTo(.02,0),o.lineTo(.075,.035),o.closePath(),this.instances(new s(o),a,r,`Directional red corner chevrons`)}createFlags(e){let t=[],n=[],r=[14985785,14243398,6535600,13947071],i=0;for(let e=10;e<this.length;e+=35){let a=this.sample(e),o=a.position.clone().addScaledVector(a.right,a.width/2+.37);t.push({position:o.clone().addScaledVector(Uc,.34),yaw:a.yaw,scale:[.018,.68,.018]}),n.push({position:o.clone().addScaledVector(Uc,.58).addScaledVector(a.right,.09),yaw:a.yaw,scale:[.18,.14,.008],color:r[i++%r.length]})}this.instances(new at(1,1,1),e,t,`Food festival flag poles outside track`);let a=this.material({color:16777215,roughness:1,side:2});this.instances(new at(1,1,1),a,n,`Festival pennants`)}createPickups(){let e=[...new Set(this.data.pickups.map(e=>e.arcM))].sort((e,t)=>e-t),t=new Set(e.filter((e,t)=>t%2==0));this.pickups=this.data.pickups.filter(e=>t.has(e.arcM)).map((e,t)=>({...e,index:t,available:!0,readyAt:0}));let n=this.material({color:9258796,emissive:5120269,emissiveIntensity:.45,roughness:.5}),r=this.material({color:16769955,emissive:6374684,emissiveIntensity:.22,roughness:.3}),i=this.material({color:16764757,transparent:!0,opacity:.78,depthWrite:!1},!0);this.pickups.length;let a=this.pickups.map(e=>({position:Wc(e.position),scale:[0,0,0]}));this.beanMesh=this.instances(new S(1,12,8),n,a,`Coffee bean pickup tokens`),this.cupMesh=this.instances(new c(.045,.032,.08,12),r,a,`Coffee cup pickup tokens`),this.handleMesh=this.instances(new je(.028,.008,5,10),r,a,`Cup token handles`),this.ringMesh=this.instances(new je(.12,.009,5,20),i,a,`Pickup gold rings`),this.pickupMeshes=[this.beanMesh,this.cupMesh,this.handleMesh,this.ringMesh];for(let e of this.pickupMeshes)e.instanceMatrix.setUsage(M),e.frustumCulled=!1;this.update(0)}extraPickups(){let e=this.data.pickups,t=[...new Set(e.map(e=>e.arcM))].sort((e,t)=>e-t),n=[];this.course.points.length;let r=(e,t,n)=>{for(let r=e-t;r<=e+n;r+=.5){let e=this.sample(r),t=e.index;if(this.data.curvatures[t]>.14||e.width<1||(this.data.elevatedSpans??[]).some(e=>t>=e.startIndex&&this.arcs[t]<=(e.descentEndArcM??e.endArcM)+1))return!1}return!0};return t.forEach((i,a)=>{let o=(i+(t[a+1]??t[0]+this.length))/2%this.length;if(!r(o,1,1))return;let s=this.sample(o),c=Math.min(.28,Math.max(.1,s.width/2-.3));[[`bean`,-1],[`cup`,1]].forEach(([t,r])=>{let i=s.position.clone().addScaledVector(s.right,r*c);n.push({id:`coffee-x${a}${t[0]}`,position:[i.x,i.y,i.z],arcM:o,lateralM:r*c,kind:t,radiusM:e[0].radiusM,respawnSeconds:e[0].respawnSeconds})})}),n}update(e){if(this.disposed)return;this.decor?.update(e),Number.isFinite(e)&&e>0&&(this.clock+=e);let t=this._dummy;for(let e of this.pickups){!e.available&&this.clock>=e.readyAt&&(e.available=!0);let n=e.position[1]+.22+Math.sin(this.clock*2.6+e.index*1.7)*.025,r=this.clock*1.6+e.index,i=(i,a,o,s=[0,0,0],c=[0,r,0])=>{t.position.set(e.position[0]+s[0],n+s[1],e.position[2]+s[2]),t.rotation.set(...c),t.scale.set(...e.available&&a?o:[0,0,0]),t.updateMatrix(),i.setMatrixAt(e.index,t.matrix)};i(this.beanMesh,e.kind===`bean`,[.043,.064,.032]),i(this.cupMesh,e.kind===`cup`,[1,1,1]),i(this.handleMesh,e.kind===`cup`,[1,1,1],[.05*Math.cos(r),0,-.05*Math.sin(r)]),i(this.ringMesh,!0,[1,1,1],[0,-.13,0],[-Math.PI/2,0,0])}for(let e of this.pickupMeshes)e.instanceMatrix.needsUpdate=!0}tryCollect(e,t){if(this.disposed)return!1;let n=Array.isArray(e)?e[0]:e?.x,r=Array.isArray(e)?e[1]:e?.y,i=Array.isArray(e)?e[2]:e?.z;if(![n,r,i].every(Number.isFinite))return!1;Number.isFinite(t)&&(this.clock=Math.max(this.clock,t));for(let e of this.pickups)if(!e.available&&this.clock>=e.readyAt&&(e.available=!0),e.available&&Math.abs(r-e.position[1])<.35&&Math.hypot(n-e.position[0],i-e.position[2])<=e.radiusM)return e.available=!1,e.readyAt=this.clock+e.respawnSeconds,this.update(0),!0;return!1}reset(){if(!this.disposed){this.clock=0;for(let e of this.pickups)e.available=!0,e.readyAt=0;this.update(0)}}dispose(){if(!this.disposed){this.disposed=!0,this.decor?.dispose(),this.root.removeFromParent(),this.body&&this.world.getRigidBody(this.body.handle)&&this.world.removeRigidBody(this.body),this.colliders.length=0;for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();for(let e of this.textures)e.dispose();this.root.clear(),this.pickups.length=0}}},Xc=1/60,Zc=[`croissant`,`macaron`,`baguette`,`coffee`];K.maxSpeed,K.boostSpeed,K.reverseSpeed;var Qc=.0171;[-1,1].flatMap(e=>[-1,1].map(t=>({x:t*.06525,y:Qc,z:e*.07425})));var $c=.09,el=.1,tl=.9,nl=2,rl=.35,il=.3,al=.2,ol=.35,sl=1.2,cl=.015,ll=.08,ul=(e,t)=>Math.atan2(-e,-t),dl=e=>Math.atan2(Math.sin(e),Math.cos(e)),fl=e=>({x:0,y:Math.sin(e/2),z:0,w:Math.cos(e/2)}),pl=e=>{if(e.isSensor())return!1;let t=e.parent();return!t||t.isFixed()||t.isKinematic()&&t.userData?.vehicleIndex===void 0};function ml({world:e,shape:t,position:n,yaw:r,delta:i,excludeBody:a}){let o=fl(r);return wa(n,i,(n,r)=>e.castShape({x:n[0],y:n[1],z:n[2]},o,{x:r[0],y:r[1],z:r[2]},t,K.skin,1,!1,void 0,void 0,void 0,a,pl))}var hl=class{constructor({RAPIER:e,world:t,scene:n,spawn:r,index:i=0,isPlayer:a=!1,driverType:o=Zc[i]||`croissant`}){this.RAPIER=e,this.world=t,this.scene=n,this.index=i,this.driverType=o,this.isPlayer=a,this.spawn=r,this.motion=ga(r.yaw),this.controls={throttle:0,brake:0,steer:0},this.speedMps=0,this.forwardSpeed=0,this.boostActive=!1,this.steering=0,this.stuckSeconds=0,this.poseVersion=0,this._velocity=[0,0,0],this._stepStart=[...r.position],this._stepDt=Xc,this._verticalSpeed=0,this._courseContext=null,this._contactCorrection=0,this._lean=0,this._slipYaw=0,this._worldSeconds=0,this.lastWallImpact=null,this._push=null,this._yawBounce=null,this._bounce=null,this._reboundAt=-1/0,this.reboundCount=0,this._wasAirborne=!1,this._landingSeconds=0,this.actionState=null,this._lastActionVerticalSpeed=0,this.supported=!0,this.body=t.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(r.position[0],r.position[1]+K.centerHeight,r.position[2]).setRotation(fl(r.yaw)).setCanSleep(!1)),this.shape=new e.Cuboid(K.halfWidth,K.halfHeight,K.halfLength),this.collider=t.createCollider(e.ColliderDesc.cuboid(K.halfWidth,K.halfHeight,K.halfLength).setFriction(0).setRestitution(0),this.body),this.controller=t.createCharacterController(K.skin),this.controller.setSlideEnabled(!0),this.controller.disableAutostep(),this.controller.disableSnapToGround(),this.controller.setMaxSlopeClimbAngle(.2),this.controller.setMinSlopeSlideAngle(.2),this.controller.setApplyImpulsesToDynamicBodies(!1),this.body.userData={vehicleIndex:i},this.visual=bs(o,{isPlayer:a}),this.root=new w,Object.assign(this.root.userData,this.visual.root.userData),this.visual.root.scale.setScalar(da),this.root.userData.authoredDimensions={...this.visual.root.userData.dimensions},this.root.userData.dimensions={width:K.halfWidth*2,length:K.halfLength*2,height:.405*da},this.root.userData.racerScale=da,this.actionPivot=new w,this.actionPivot.name=`kart-action-pivot`,this.actionPivot.position.y=$c,this.visual.root.position.y=-.09,this.actionPivot.add(this.visual.root),this.root.add(this.actionPivot),this.contactShadow=this.visual.root.getObjectByName(`contact-shadow`),this.contactShadow&&(this.root.add(this.contactShadow),this.contactShadow.scale.setScalar(da),this.contactShadow.position.y=.003),this.root.name=`kart-${i+1}-${o}`,this.root.userData.vehicle=this,this.driver=this.visual.driver,this.wheels=this.visual.wheels,this._fadeMaterials=[];let s=new Map;this.root.traverse(e=>{if(!e.isMesh)return;let t=e=>{if(!s.has(e)){let t=e.clone();s.set(e,t),this._fadeMaterials.push({material:t,opacity:t.opacity,transparent:t.transparent,depthWrite:t.depthWrite})}return s.get(e)};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}),this.driver.setMode(a?`idle`:`race`,0),n.add(this.root),this.setPose(r)}getYaw(){return this.motion.yaw}getPosition(){let e=this.body.translation();return[e.x,e.y-K.centerHeight,e.z]}getVelocity(){return[...this._velocity]}getForwardSpeed(){return this.forwardSpeed}getHorizontalSpeed(){return this.speedMps}setPlayer(e){this.isPlayer=!!e,this.root.userData.isPlayer=this.isPlayer,this.visual.setPlayer(this.isPlayer)}setCourseContext(e,t,n=1/0,r=K.maxSpeed){this._courseContext={course:e,progress:t,previewSpeed:n,speedLimit:r}}setActionState(e){let t=!!e?.airborne;this._wasAirborne&&!t&&(this._landingSeconds=.12),this._wasAirborne=t,this.actionState=e}setPose({position:e,yaw:t}){if(!e?.every(Number.isFinite)||!Number.isFinite(t))throw Error(`KartVehicle.setPose requires a finite ground position and yaw`);let n={x:e[0],y:e[1]+K.centerHeight,z:e[2]},r=fl(t);this.body.setTranslation(n,!0),this.body.setNextKinematicTranslation(n),this.body.setRotation(r,!0),this.body.setNextKinematicRotation(r),this.body.setLinvel({x:0,y:0,z:0},!0),this.body.setAngvel({x:0,y:0,z:0},!0),this.motion=ga(t),this.controls={throttle:0,brake:0,steer:0},this.stuckSeconds=0,this.steering=0,this.forwardSpeed=0,this.speedMps=0,this._verticalSpeed=0,this._velocity=[0,0,0],this._lean=0,this._slipYaw=0,this._wasAirborne=!1,this._landingSeconds=0,this.lastWallImpact=null,this._push=null,this._yawBounce=null,this._bounce=null,this._reboundAt=-1/0,this.actionState=null,this._lastActionVerticalSpeed=0,this._stepStart=[...e],this._plannedCenter=[n.x,n.y,n.z],this.poseVersion+=1,this.syncVisual(0,!1)}#e(e,t,n){if(Math.abs(t-n)<1e-7)return!1;let r=!1,i={x:e[0],y:e[1],z:e[2]},a=fl(t),o=fl(n);return this.world.intersectionsWithShape(i,a,this.shape,e=>{let t=e.contactShape(this.shape,i,a,0);if(!t||Math.abs(t.normal1.y)>.65||t.distance>-18e-5)return!0;let n=e.contactShape(this.shape,i,o,0);return!n||t.distance<n.distance-9e-5?(r=!0,!1):!0},void 0,void 0,this.collider,this.body,pl),r}#t(e,t){let n=null,r={x:e[0],y:e[1],z:e[2]};return this.world.intersectionsWithShape(r,fl(t),this.shape,e=>{let i=e.contactShape(this.shape,r,fl(t),0);return!i||Math.abs(i.normal1.y)>.65||i.distance>-3e-4||(!n||i.distance<n.distance)&&(n=i),!0},void 0,void 0,this.collider,this.body,pl),n}#n(){for(let e=0;e<4;e+=1){let e=this.#t(this._plannedCenter,this.motion.yaw);if(!e)return;let t=e.normal1.x,n=e.normal1.z,r=Math.hypot(t,n);if(r<1e-6)return;t/=r,n/=r;let i=-e.distance+2e-4,a=ml({world:this.world,shape:this.shape,position:this._plannedCenter,yaw:this.motion.yaw,delta:[t*i,0,n*i],excludeBody:this.body});this._plannedCenter=a.position}}#r(e,t){let n=this._courseContext,r=n&&Ca(n.course,n.progress,e);if(r&&r.distance<=r.halfWidth+.22)return this.supported=!this.actionState?.airborne,this._verticalSpeed=0,r.position[1]+this.#i();let i=e[1]-this.#i(),a=new this.RAPIER.Ray({x:e[0],y:i+.26,z:e[2]},{x:0,y:-1,z:0}),o=this.world.castRayAndGetNormal(a,.54,!0,void 0,void 0,this.collider,this.body,pl);return o&&o.normal.y>.65?(this.supported=!this.actionState?.airborne,this._verticalSpeed=0,i+.26-o.timeOfImpact+this.#i()):n?(this.supported=!1,this._verticalSpeed=Math.max(-5,this._verticalSpeed-9.81*t),i+this._verticalSpeed*t):i+this.#i()}#i(){return Number.isFinite(this.actionState?.height)?Math.max(0,this.actionState.height):0}updateVehicle(e,t={},n=!1){let r=ha(e);if(this.controls={throttle:q(Number.isFinite(t.throttle)?t.throttle:0,0,1),brake:q(Number.isFinite(t.brake)?t.brake:0,0,1),steer:q(Number.isFinite(t.steer)?t.steer:0,-1,1)},this.boostActive=!!n,!r)return;this._worldSeconds+=r,this._stepDt=r,this._stepStart=this.getPosition(),this._contactCorrection=0;let i=this.body.translation(),a=[i.x,i.y,i.z],o=this.motion.yaw,s=ba(this.motion,this.controls,r,{boostActive:this.boostActive,speedLimit:this._courseContext?.speedLimit,previewSpeed:this._courseContext?.previewSpeed,aiCatchup:!this.isPlayer});this.motion=s.state;let c=0;if(this._yawBounce&&(this._yawBounce.ttl-=r,this._yawBounce.ttl<=0&&(this._yawBounce=null)),this._yawBounce){let e=Math.sign(this._yawBounce.rate)*Math.min(Math.abs(this._yawBounce.remaining),Math.abs(this._yawBounce.rate)*r);this.motion.yaw=dl(this.motion.yaw+e),this._yawBounce.remaining-=e,c=e,Math.abs(this._yawBounce.remaining)<1e-9&&(this._yawBounce=null)}if(this.#e(a,this.motion.yaw,o)){c&&(this._yawBounce={...this._yawBounce??{rate:c/r,ttl:.4},remaining:(this._yawBounce?.remaining??0)+c}),this.motion.yaw=o,this.motion.yawRate=0;let{forward:e}=ua(o);s.delta[0]=e.x*this.motion.speed*r,s.delta[2]=e.z*this.motion.speed*r}if(this._push){let e=Math.min(this._push.remaining,this._push.rate*r);s.delta[0]+=this._push.normal[0]*e,s.delta[2]+=this._push.normal[2]*e,this._push.remaining-=e,this._push.remaining<1e-9&&(this._push=null)}let l=[a[0]+s.delta[0],a[1]-K.centerHeight,a[2]+s.delta[2]],u=this.#r(l,r),d=Math.hypot(s.delta[0],s.delta[2])*.12+.01,f=Number.isFinite(this.actionState?.verticalSpeed)?this.actionState.verticalSpeed:0,p=this.actionState?Math.max(Math.abs(f),Math.abs(this._lastActionVerticalSpeed))*r+.012:0;s.delta[1]=q(u+K.centerHeight-a[1],-Math.max(d+p,Math.abs(this._verticalSpeed)*r),d+p),this._lastActionVerticalSpeed=f,this.body.setRotation(fl(this.motion.yaw),!0),this.world.propagateModifiedBodyPositionsToColliders();let m=ml({world:this.world,shape:this.shape,position:a,yaw:this.motion.yaw,delta:s.delta,excludeBody:this.body});this.controller.computeColliderMovement(this.collider,{x:m.displacement[0],y:m.displacement[1],z:m.displacement[2]},this.RAPIER.QueryFilterFlags.EXCLUDE_DYNAMIC|this.RAPIER.QueryFilterFlags.EXCLUDE_KINEMATIC|this.RAPIER.QueryFilterFlags.EXCLUDE_SENSORS);let h=this.controller.computedMovement(),g=[h.x,h.y,h.z],_={position:a.map((e,t)=>e+g[t]),displacement:g,hits:[...m.hits]};for(let e=0;e<this.controller.numComputedCollisions();e+=1)_.hits.push(this.controller.computedCollision(e));this._plannedCenter=_.position,this.#e(this._plannedCenter,this.motion.yaw,o)&&(this.motion.yaw=o,c&&(this._yawBounce={...this._yawBounce??{rate:c/r,ttl:.4},remaining:(this._yawBounce?.remaining??0)+c}),this.body.setRotation(fl(o),!0)),this.#n();let{forward:v}=ua(this.motion.yaw),y=_.hits.filter(e=>Math.abs(e.normal1?.y??1)<.65),b=null;for(let e of y){let t=e.normal1,n=Math.hypot(t.x,t.y,t.z);if(n<1e-8)continue;let r=[t.x/n,t.y/n,t.z/n],i=q(Math.abs(v.x*r[0]+v.z*r[2]),0,1);(!b||i>b.c)&&(b={c:i,normal:r})}if(b){this.lastWallImpact={speedInto:Math.abs(this.motion.speed)*b.c,normal:b.normal,time:this._worldSeconds};let e=this.motion.speed,t=b.c;t>=tl&&Math.abs(e)>nl?(this.motion.speed*=rl,this.#s(b.normal,e)):(this.motion.speed*=1-il*t*t,t>=al&&t<tl&&!this._yawBounce&&this.#o(b.normal,e)),this.reboundCount+=1}this.steering=this.motion.steer,this.#c()}#a(e,t){let{forward:n}=ua(this.motion.yaw),r=t>=0?1:-1,i=[n.x*r,n.z*r],a=[e[0],e[2]],o=Math.hypot(a[0],a[1]);return o<1e-6?null:(a=[a[0]/o,a[1]/o],a[0]*i[0]+a[1]*i[1]>0&&(a=[-a[0],-a[1]]),{d:i,n:a})}#o(e,t){let n=this.#a(e,t);if(!n)return;let{d:r,n:i}=n,a=r[0]*i[0]+r[1]*i[1],o=[r[0]-a*i[0],r[1]-a*i[1]];if(Math.hypot(o[0],o[1])<1e-4)return;let s=q(dl(ul(o[0],o[1])-ul(r[0],r[1])),-.35,ol);Math.abs(s)<.001||(this._yawBounce={remaining:s,rate:Math.sign(s)*sl,ttl:.4})}#s(e,t){let n=this.#a(e,t);n&&(this._push={normal:[n.n[0],0,n.n[1]],remaining:cl,rate:cl/ll})}#c(){let e=this._plannedCenter;this.body.setNextKinematicTranslation({x:e[0],y:e[1],z:e[2]}),this.body.setNextKinematicRotation(fl(this.motion.yaw))}getPlannedPose(){return{position:[...this._plannedCenter],yaw:this.motion.yaw}}applyContactCorrection(e){let t=Math.hypot(e[0],e[2]),n=Math.max(0,K.contactCorrection-this._contactCorrection);if(!t||!n)return;let r=Math.min(1,n/t),i=ml({world:this.world,shape:this.shape,position:this._plannedCenter,yaw:this.motion.yaw,delta:[e[0]*r,0,e[2]*r],excludeBody:this.body});this._contactCorrection+=Math.hypot(i.displacement[0],i.displacement[2]),this._plannedCenter=i.position,this.motion.speed*=.985,this.#c()}clampSpeed(){let e=this.isPlayer?K.maxSpeed:Math.max(K.maxSpeed,Math.min(K.aiCatchupMax,this._courseContext?.speedLimit??K.maxSpeed));this.motion.speed=q(this.motion.speed,-K.reverseSpeed,this.boostActive?K.boostSpeed:e);let t=this.getPosition();this._velocity=t.map((e,t)=>(e-this._stepStart[t])/this._stepDt);let{forward:n}=ua(this.getYaw());this.forwardSpeed=this._velocity[0]*n.x+this._velocity[2]*n.z,this.speedMps=Math.hypot(this._velocity[0],this._velocity[2])}setCameraFade(e=1){let t=q(e,.15,1);if(t!==this._cameraFade){this._cameraFade=t;for(let e of this._fadeMaterials){let n=t<.999||e.transparent;e.material.transparent!==n&&(e.material.transparent=n,e.material.needsUpdate=!0),e.material.opacity=e.opacity*t,e.material.depthWrite=t<.999?!1:e.depthWrite}}}syncVisual(e,t=!0){let n=ha(e),r=this.getPosition();this.root.position.set(...r);let i=q(Math.abs(this.motion.speed)/K.maxSpeed,0,1),a=-this.motion.steer*i*.12,o=-this.motion.steer*i*.1;this._lean=lt.damp(this._lean,a,10,n),this._slipYaw=lt.damp(this._slipYaw,o,10,n),this.root.rotation.set(0,this.getYaw(),0,`YXZ`);let s=0,c=0;if(this._bounce){this._bounce.seconds+=n;let e=this._bounce.seconds/el;if(e>=1)this._bounce=null;else{let{forward:t,right:n}=ua(this.getYaw()),r=Math.sin(Math.PI*e)*this._bounce.height,[i,a]=this._bounce.normal;s=(i*n.x+a*n.z)*r,c=-(i*t.x+a*t.z)*r}}this.actionPivot.position.set(s,$c+(Number.isFinite(this.actionState?.bounce)?this.actionState.bounce:0),c),this.actionPivot.rotation.set(Number.isFinite(this.actionState?.pitch)?this.actionState.pitch:0,this._slipYaw,(Number.isFinite(this.actionState?.roll)?this.actionState.roll:0)+this._lean),this.visual.root.scale.set(da,da*(1-.1*q(this._landingSeconds/.12,0,1)),da),this._landingSeconds=Math.max(0,this._landingSeconds-n),this.contactShadow&&(this.contactShadow.position.y=.003-this.#i(),this.contactShadow.visible=this.#i()<.55),this.visual.update(ha(e),{steer:this.controls.steer,speed:this.forwardSpeed/da,boost:this.boostActive,enabled:t})}dispose(){this.setCameraFade(1),this.scene.remove(this.root),this.world.removeCharacterController(this.controller),this.world.removeRigidBody(this.body),this.visual.dispose();for(let{material:e}of this._fadeMaterials)e.dispose()}},gl=[`croissant`,`macaron`,`baguette`,`coffee`],_l=.92,vl=()=>({throttle:0,brake:0,steer:0});function yl(e){let t=Es(e),n=t.tangents[0],r=[-n[2],0,n[0]],i=e.points[0],a=Math.atan2(-n[0],-n[2]),o=[i[0]-n[0]*.6,i[1],i[2]-n[2]*.6];return Qs(Ca(e,{nextGateIndex:1,metrics:t},o).halfWidth).map(o=>{let s=[i[0]-n[0]*.6+r[0]*o,i[1],i[2]-n[2]*.6+r[2]*o];return s[1]=Ca(e,{nextGateIndex:1,metrics:t},s).position[1],{position:s,yaw:a}})}function bl(e,t){for(let n=0;n<2;n+=1)for(let r=0;r<e.length;r+=1)for(let i=r+1;i<e.length;i+=1){let a=Ta(e[r].getPlannedPose(),e[i].getPlannedPose());if(!a)continue;if(n===0){t?.(e[r],e[i],a);for(let t of[e[r],e[i]])t.motion&&(t.motion.speed*=_l)}let o=Math.min(.05*da,a.depth*.5+1e-4*da);e[r].applyContactCorrection(a.normal.map(e=>-e*o)),e[i].applyContactCorrection(a.normal.map(e=>e*o))}}var xl=class e{static async create(t,n,{shadowQuality:r=`standard`}={}){let i=await Ec(()=>import(`./rapier-BcnL-M2-.js`),[],import.meta.url);await i.init();let a=Ts(t.course),o=new i.World({x:0,y:-9.81,z:0});o.timestep=Xc,o.integrationParameters.maxCcdSubsteps=2;let s=t.city.scene;s.name=`Bistro city`;let c=[];s.traverse(e=>{e.isMesh&&(e.castShadow=r===`standard`,e.receiveShadow=!0,c.push(e))});let l=[],u;try{if(!c.length)throw Error(`city.glb に表示meshがありません`);n.add(s);let d=o.createRigidBody(i.RigidBodyDesc.fixed()),f=i.ColliderDesc.trimesh(t.collision.vertices,t.collision.indices).setFriction(.92).setRestitution(0);return o.createCollider(f,d),u=new Yc({scene:n,RAPIER:i,world:o,course:a}),o.step(),yl(a).forEach((e,t)=>l.push(new hl({RAPIER:i,world:o,scene:n,spawn:e,index:t,driverType:gl[t],isPlayer:t===0}))),new e({world:o,course:a,cityRoot:s,cityMeshes:c,vehicles:l,track:u,shadowQuality:r})}catch(e){for(let e of l)e.dispose();throw u?.dispose(),n.remove(s),o.free(),e}}constructor({world:e,course:t,cityRoot:n,cityMeshes:r,vehicles:i,track:a,shadowQuality:o=`standard`}){this.world=e,this.course=t,this.cityRoot=n,this.cityMeshes=r,this.shadowQuality=o,this.vehicles=i,this.runtimeSpawns=yl(t),this.minimumLaneHalfWidth=Math.min(t.halfWidth,...(t.raceTrack?.laneWidths??[]).filter(e=>Number.isFinite(e)&&e>0).map(e=>e*.5)),this.track=a,this.actionSystem=null,this.playerIndex=0,this.worldSeconds=0,this.phase=`select`,this.resetRun()}get player(){return this.vehicles[this.playerIndex]}get playerProgress(){return this.progresses[this.playerIndex]}selectDriver(e){let t=gl.indexOf(e);return t<0?!1:(this.playerIndex=t,this.vehicles.forEach((e,n)=>{e.setPlayer(n===t),e.driver.setMode(n===t?`idle`:`race`)}),this.aiStates=this.vehicles.map((e,t)=>oc(t,this.vehicles.filter(e=>!e.isPlayer).indexOf(e),Ca(this.course,this.progresses[t],e.getPosition()).halfWidth)),!0)}resetRun(){this.worldSeconds=0,this.track?.reset?.(),this.actionSystem?.reset(),this.vehicles.forEach((e,t)=>{e.spawn=this.runtimeSpawns[t],e.setPose(this.runtimeSpawns[t])}),this.progresses=this.vehicles.map(()=>new ks(this.course)),this.previousPositions=this.vehicles.map(e=>e.getPosition()),this.item=new bc,this.events=[],this.pendingEvents=[],this.lastWallImpactTimes=this.vehicles.map(()=>void 0),this.recoveryStates=this.vehicles.map(()=>({stuck:0,offcourse:0,cooldown:0,stage:null,remaining:0,pose:null,reason:null})),this.aiStates=this.vehicles.map((e,t)=>oc(t,this.vehicles.filter(e=>!e.isPlayer).indexOf(e),Ca(this.course,this.progresses[t],e.getPosition()).halfWidth)),this.vehicles.forEach((e,t)=>{e.setCourseContext(this.course,this.progresses[t]),e.driver.setMode(t===this.playerIndex?`idle`:`race`,.15)}),this.world.propagateModifiedBodyPositionsToColliders()}#e(e,t,n,r){let i=e.getPosition(),a=dc(e.speedMps),o=js(this.course,t,i,a),s=js(this.course,t,i,a+.6),c=s[0]-o[0],l=s[2]-o[2],u=Math.hypot(c,l)||1,d=this.vehicles.filter(e=>!e.isPlayer).indexOf(e),f=Ca(this.course,t,i),p=[];for(let e=0;e<this.vehicles.length;e+=1){if(e===n)continue;let t=this.vehicles[e],r=t.getPosition(),a=(r[0]-i[0])*f.tangent[0]+(r[2]-i[2])*f.tangent[2],o=(r[0]-f.position[0])*f.right[0]+(r[2]-f.position[2])*f.right[2];p.push({along:a,lateral:o,speed:t.speedMps})}let m=this.course.raceTrack?.curvatures?.[f.segmentIndex]??0,h=f.halfWidth,g=t.metrics.totalLength,_=e=>((e.s-t.progressDistance)%g+g)%g,v=e=>({along:_(e),lateral:e.offset??0,halfWidth:(e.width??.22)*.5,kind:e.kind,moving:!!e.moving}),y=(this.actionSystem?.movers??[]).flatMap(t=>{let n=Math.min(3,_(t)/Math.max(.8,e.speedMps));return[n,n+.3].map(e=>({...v(t),lateral:this.actionSystem.moverOffset(t,this.actionSystem.clock+e),lead:e}))}),b=[...this.actionSystem?.obstacles??[],...this.actionSystem?.bumps??[]].map(v).concat(y),x=(this.actionSystem?.ramps??[]).map(v),S=lc(this.aiStates[n],{index:n,aiIndex:d,elapsed:t.elapsed,signedGap:t.progressDistance-this.playerProgress.progressDistance,traffic:p,obstacles:b,ramps:x,curvature:m,halfWidth:h,dt:r,playerSpeed:this.playerSpeedSmooth??0,playerRemaining:t.metrics.totalLength*(this.course.laps??2)-this.playerProgress.progressDistance,sideLimit:Sa(this.course,f,t.metrics,1.5+e.speedMps*.3)-Xs});if(this.aiStates[n]=S,S.reacting)return vl();S.hopNeeded&&this.actionSystem?.requestHop?.(n);let C=_c(this.course,t,i,12,S.speedCap);for(let e of p)e.along>.24&&e.along<.65&&Math.abs(e.lateral-S.side)<.171&&(C=Math.min(C,Math.max(1.2,e.speed+(e.along-.35)*2)));o[0]+=-l/u*S.side,o[2]+=c/u*S.side;let w=uc(e.getYaw(),i,o,e.forwardSpeed,{...e.motion,boost:e.actionState?.boostRemaining>0});return{...vc(e.forwardSpeed,C),steer:w}}#t(e,t,n=!1){let r=this.recoveryStates[e];if(r.stage||this.progresses[e].finishedAt!==null)return null;r.pose=Ms(this.course,this.progresses[e]),this.vehicles[e].motion.speed=0,r.stage=`out`,r.remaining=.18,r.reason=t;let i={type:`recover`,vehicleIndex:e,reason:t,stage:`out`,duration:.18};return(n?this.pendingEvents:this.events).push(i),r.pose}#n(e,t){let n=this.recoveryStates[e];if(n.cooldown=Math.max(0,n.cooldown-t),!n.stage)return!1;if(n.remaining-=t,n.remaining<=0&&n.stage===`out`){let t=this.vehicles[e];n.pose=Ms(this.course,this.progresses[e]),t.setPose(n.pose),this.previousPositions[e]=t.getPosition(),n.stage=`in`,n.remaining=.18,n.cooldown=2.8,n.stuck=0,n.offcourse=0,this.events.push({type:`recover`,vehicleIndex:e,reason:n.reason,stage:`in`,duration:.18,teleported:!0})}else n.remaining<=0&&(n.stage=null);return!0}#r(e,t,n,r){let i=this.recoveryStates[t];if(i.stage||i.cooldown>0||this.progresses[t].finishedAt!==null)return;let a=e.getPosition(),o=Ca(this.course,this.progresses[t],a),s=!a.every(Number.isFinite),c=o&&a[1]<o.position[1]-.5;if(!s&&!c&&(e.actionState?.airborne||e.actionState?.tumbleRemaining>0)){i.offcourse=0,i.stuck=0;return}let l=s||!o||o.distance>o.halfWidth+.4||Math.abs(a[1]-o.position[1])>.5,u=r.throttle>.3&&r.brake<.1&&e.getHorizontalSpeed()<.15;i.offcourse=l?i.offcourse+n:0,i.stuck=u?i.stuck+n:Math.max(0,i.stuck-n*2),i.offcourse>=.45?this.#t(t,`offcourse`):i.stuck>2.5&&this.#t(t,`stuck`)}fixedStep(e,{phase:t=`select`,playerControls:n=vl(),playerAction:r=!1,playerActionHeld:i=!1}={}){let a=ha(e);if(this.phase=t,this.events=this.pendingEvents.splice(0),!a||t===`paused`)return this.events;let o=t===`racing`;this.worldSeconds+=a,this.track?.update(a),o&&this.progresses.forEach(e=>e.stepTime(a));let s=Math.max(0,this.player?.forwardSpeed??0);this.playerSpeedSmooth=o?(this.playerSpeedSmooth??0)+(s-(this.playerSpeedSmooth??0))*(1-Math.exp(-a/.5)):0,this.events.push(...this.actionSystem?.step(a,{running:o,playerIndex:this.playerIndex,actionPressed:r,actionHeld:i,progresses:this.progresses,worldSeconds:this.worldSeconds})??[]);let c=[];for(let e=0;e<this.vehicles.length;e+=1){let t=this.vehicles[e],r=this.progresses[e],i=o&&this.#n(e,a);t.setActionState(this.actionSystem?.getState(e)??null);let s=!o||r.finishedAt!==null||i||t.actionState?.tumbleRemaining>0?vl():e===this.playerIndex?n:this.#e(t,r,e,a);t.actionState?.tumbleRecoveryRemaining>0&&(s={throttle:(s.throttle??0)*.5,brake:(s.brake??0)*.5,steer:(s.steer??0)*.5});let l=t.actionState?.boostRemaining>0,u=o&&(e===this.playerIndex&&this.item.active||l),d=e===this.playerIndex?u?K?.boostSpeed??7.6:K?.maxSpeed??6:this.aiStates[e].speedCap,f=e===this.playerIndex?1/0:_c(this.course,r,t.getPosition(),12,d);t.setCourseContext(this.course,r,f,d),t.driver.setMode(r.finishedAt===null?o?`race`:`idle`:this.getRanks()[0].index===e?`celebrate`:`defeat`),t.updateVehicle(a,s,u);let p=t.lastWallImpact;o&&p&&Number.isFinite(p.time)&&p.time!==this.lastWallImpactTimes[e]&&(this.lastWallImpactTimes[e]=p.time,this.actionSystem?.onWallImpact?.(t,p)),c.push(t.controls)}bl(this.vehicles,(e,t,n)=>this.actionSystem?.onContact(e,t,n)),this.world.timestep=a,this.world.step();for(let e of this.vehicles)e.clampSpeed();for(let e of this.vehicles)e.syncVisual(a,t!==`paused`);if(o){this.item.step(a),this.playerProgress.finishedAt===null&&!this.item.available&&this.track?.tryCollect(this.player.getPosition(),this.worldSeconds)&&(this.item.grant(),this.events.push({type:`pickup`,vehicleIndex:this.playerIndex}));for(let e=0;e<this.vehicles.length;e+=1){let t=this.vehicles[e],n=t.getPosition(),r=this.progresses[e].update(this.previousPositions[e],n);r&&this.events.push({type:r.finished?`finish`:`gate`,vehicleIndex:e,...r}),this.previousPositions[e]=n,this.#r(t,e,a,c[e]),e===this.playerIndex&&r?.finished&&this.events.push({type:`player-finish`,vehicleIndex:e,time:this.progresses[e].finishedAt})}}else this.vehicles.forEach((e,t)=>{this.previousPositions[t]=e.getPosition()});return this.events}useItem(){return this.item.tryUse({raceActive:this.phase===`racing`&&this.playerProgress.finishedAt===null})}respawnPlayer(){return this.player.actionState?.airborne||this.player.actionState?.tumbleRemaining>0?null:this.#t(this.playerIndex,`manual`,!0)}getRanks(){return As(this.vehicles.map((e,t)=>({vehicle:e,progress:this.progresses[t],index:t})))}allFinished(){return this.progresses.every(e=>e.finishedAt!==null)}},Sl=new Set([`KeyW`,`KeyS`,`KeyA`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),Cl=class{constructor(e,t={}){this.canvas=e,this.callbacks=t,this.keys=new Set,this.lookX=0,this.lookY=0,this.resetRequested=!1,this.actionRequested=!1,this.running=!1,this.lastPointerLocked=!1,this.bound=!1,this.#e()}#e(){this.bound||(this.bound=!0,window.addEventListener(`keydown`,e=>{e.code===`Escape`&&!e.repeat?this.callbacks.onPause?.(`Escape`):e.code===`KeyP`&&!e.repeat?(e.preventDefault(),this.callbacks.onPause?.(`P`)):e.code===`KeyR`&&!e.repeat&&this.running?(e.preventDefault(),this.resetRequested=!0):e.code===`Space`&&this.running?(e.preventDefault(),e.repeat||(this.actionRequested=!0),this.actionHeld=!0):Sl.has(e.code)&&(this.keys.add(e.code),e.preventDefault())}),window.addEventListener(`keyup`,e=>{e.code===`Space`&&(this.actionHeld=!1),this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.clear(),this.callbacks.onFocusLost?.(`window blur`)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(this.clear(),this.callbacks.onFocusLost?.(`document hidden`))}),document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===this.canvas;this.lastPointerLocked&&!e&&(this.clear(),this.callbacks.onLockLost?.()),this.lastPointerLocked=e}),document.addEventListener(`pointerlockerror`,()=>{this.pointerLockFailed=!0,this.callbacks.onMessage?.(`マウスロックを使えません（キーボードで操作できます）`)}),document.addEventListener(`mousemove`,e=>{let t=document.pointerLockElement===this.canvas,n=!t&&this.running&&e.target===this.canvas;(t||n)&&(this.lookX+=e.movementX||0,this.lookY+=e.movementY||0)}),document.addEventListener(`click`,e=>{e.button===0&&e.target===this.canvas&&this.running&&(e.preventDefault(),this.callbacks.onUseItem?.())},!0))}requestPointerLock(){if(typeof this.canvas.requestPointerLock!=`function`)return this.pointerLockFailed=!0,this.callbacks.onMessage?.(`マウスロックを使えません（キーボードで操作できます）`),!1;this.pointerLockFailed=!1;try{let e=this.canvas.requestPointerLock();return e&&typeof e.catch==`function`&&e.catch(()=>{this.pointerLockFailed=!0,this.callbacks.onMessage?.(`マウスロックを開始できません（キーボードで操作できます）`)}),!0}catch{return this.pointerLockFailed=!0,this.callbacks.onMessage?.(`マウスロックを開始できません（キーボードで操作できます）`),!1}}setRunning(e){this.running=!!e,this.running||this.clear()}controls(){if(!this.running)return{throttle:0,brake:0,steer:0};let e=this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`),t=this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`),n=this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`),r=this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`);return{throttle:e&&!t?1:0,brake:+!!t,steer:Number(n)-Number(r)}}consumeLook(){let e={x:this.lookX,y:this.lookY};return this.lookX=0,this.lookY=0,e}consumeReset(){let e=this.resetRequested;return this.resetRequested=!1,e}isActionHeld(){return!!this.actionHeld&&this.running}consumeAction(){let e=this.actionRequested;return this.actionRequested=!1,e}clear(){this.keys.clear(),this.actionHeld=!1,this.lookX=0,this.lookY=0,this.resetRequested=!1,this.actionRequested=!1}},wl=[{id:`croissant`,name:`クロワッサン`,color:`#F4C152`,icon:`🥐`},{id:`macaron`,name:`マカロン`,color:`#EE8DB3`,icon:`🍬`},{id:`baguette`,name:`バゲット`,color:`#E9C98A`,icon:`🥖`},{id:`coffee`,name:`コーヒー`,color:`#9DD3C0`,icon:`☕`}],Tl={1:`やったー！`,2:`おしい！`,3:`次こそ！`,4:`くやしい…`},El={gear:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6a.5.5 0 0 0 .1-.6l-1.9-3.3a.5.5 0 0 0-.6-.2l-2.4 1a7.4 7.4 0 0 0-1.7-1l-.4-2.5a.5.5 0 0 0-.5-.4h-3.8a.5.5 0 0 0-.5.4l-.4 2.5a7.4 7.4 0 0 0-1.7 1l-2.4-1a.5.5 0 0 0-.6.2L2.6 8.8a.5.5 0 0 0 .1.6l2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6a.5.5 0 0 0-.1.6l1.9 3.3c.1.2.4.3.6.2l2.4-1c.5.4 1.1.7 1.7 1l.4 2.5c0 .2.3.4.5.4h3.8c.2 0 .5-.2.5-.4l.4-2.5c.6-.3 1.2-.6 1.7-1l2.4 1c.2.1.5 0 .6-.2l1.9-3.3a.5.5 0 0 0-.1-.6zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>`,note:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V8h7V3z"/></svg>`,left:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M15 4 7 12l8 8"/></svg>`,right:`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="m9 4 8 8-8 8"/></svg>`,mouse:`<svg viewBox="0 0 24 32" aria-hidden="true"><rect x="3" y="2" width="18" height="28" rx="9" fill="#FFF6E6" stroke="currentColor" stroke-width="2.4"/><path d="M12 2v11M3 13h18" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M12 2a9 9 0 0 0-9 9v2h9z" fill="#E5533D" stroke="currentColor" stroke-width="2.4"/></svg>`},Dl=`<nav class="credits" aria-label="クレジット"><a href="https://developer.nvidia.com/orca/amazon-lumberyard-bistro" target="_blank" rel="noopener noreferrer">Bistro / Amazon Lumberyard (CC BY 4.0)</a><a href="https://threejs.org/" target="_blank" rel="noopener noreferrer">Three.js</a><a href="https://rapier.rs/" target="_blank" rel="noopener noreferrer">Rapier</a></nav>`,Ol=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),kl=(e=0)=>`${String(Math.floor(Math.max(0,e)/60)).padStart(2,`0`)}:${(Math.max(0,e)%60).toFixed(2).padStart(5,`0`)}`,Al=[`音楽：魔王魂 / 効果音：効果音ラボ`];function jl(e,t,n=wl.map(e=>e.id)){let r=n?.length?n:wl.map(e=>e.id);return r[(Math.max(0,r.indexOf(e))+(t<0?-1:1)+r.length)%r.length]}var Ml=e=>`<div class="top-icons"><button class="icon-btn" data-action="openSettings" aria-label="設定">${El.gear}</button><button class="icon-btn" data-action="toggleAudio" data-audio aria-label="音" aria-pressed="${!e}" data-off="${e}">${El.note}</button></div>`,Nl=class{constructor(e,t={}){this.root=e,this.actions=t,this.mapCache=null,this.modalHandlers=null,this.order=wl.map(e=>e.id),this.credits=[...Al],this.transientTimers=new Set,this.screen=document.createElement(`div`),this.screen.className=`screen-layer`,this.modal=document.createElement(`div`),this.modal.className=`modal-layer`,e.append(this.screen,this.modal),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-driver]`);if(t){this.actions.selectDriver?.(t.dataset.driver);return}let n=e.target.closest(`[data-action]`);n&&this.actions[n.dataset.action]?.(n.dataset.arg,e)}),e.addEventListener(`input`,e=>{e.target.dataset.setting&&this.actions.settingChange?.(e.target.dataset.setting,e.target.value)}),e.addEventListener(`keydown`,e=>{if(e.key!==`Tab`||!this.hasModal)return;let t=[...this.modal.querySelectorAll(`button,input,select,a[href]`)];if(!t.length)return;let n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())})}setSelectionOrder(e){let t=wl.map(e=>e.id),n=(e||[]).filter((e,n,r)=>t.includes(e)&&r.indexOf(e)===n);this.order=[...n,...t.filter(e=>!n.includes(e))]}setCredits(e){this.credits=(Array.isArray(e)?e:[e]).map(String).filter(Boolean)}clearTransient(){clearTimeout(this.toastTimer),clearTimeout(this.popTimer);for(let e of this.transientTimers)clearTimeout(e);this.transientTimers.clear(),document.querySelectorAll(`.toast, .pop-text, .edge-flash`).forEach(e=>e.remove()),this.screen.querySelector(`#hud-item`)?.classList.remove(`item-get`)}#e(e,t){let n=setTimeout(()=>{this.transientTimers.delete(n),e()},t);return this.transientTimers.add(n),n}pulseItem(){let e=this.screen.querySelector(`#hud-item`);e&&(e.classList.remove(`item-get`),e.offsetWidth,e.classList.add(`item-get`),this.#e(()=>e.classList.remove(`item-get`),700))}edgeFlash(){document.querySelectorAll(`.edge-flash`).forEach(e=>e.remove());let e=document.createElement(`div`);e.className=`edge-flash`,e.setAttribute(`aria-hidden`,`true`),this.root.append(e),this.#e(()=>e.remove(),320)}get hasModal(){return this.modal.childElementCount>0}primaryButton(){return(this.hasModal?this.modal:this.screen).querySelector(`[data-primary]`)}#t(e,{onOk:t=null,onCancel:n=null}={}){this.#n(!1),this.modalReturnFocus=document.activeElement,this.modalHandlers={onOk:t,onCancel:n},this.modal.innerHTML=e,this.modal.querySelector(`[data-primary]`)?.focus()}#n(e){this.modal.innerHTML=``,e&&this.modalReturnFocus?.isConnected&&this.modalReturnFocus.focus?.(),this.modalReturnFocus=null}modalOk(){let e=this.modalHandlers;this.modalHandlers=null,this.#n(!0),e?.onOk?.()}modalCancel(){if(!this.hasModal)return!1;let e=this.modalHandlers;return this.modalHandlers=null,this.#n(!0),e?.onCancel?.(),!0}closeModalSilently(){this.modalHandlers=null,this.#n(!1)}showSettings({sensitivity:e=1,volume:t=.6,quality:n=`standard`}={}){this.#t(`<div class="modal" role="dialog" aria-modal="true" aria-label="設定"><div class="modal-card settings-card">
      <div class="modal-head"><h2>設定</h2><button class="icon-btn small" data-action="modalCancel" aria-label="閉じる">×</button></div>
      <label class="field"><span>視点の感度</span><input data-setting="sensitivity" type="range" min="0.5" max="1.5" step="0.1" value="${e}"></label>
      <label class="field"><span>音量</span><input data-setting="volume" type="range" min="0" max="1" step="0.1" value="${t}"></label>
      <label class="field"><span>画質</span><select data-setting="quality"><option value="standard" ${n===`standard`?`selected`:``}>標準</option><option value="low" ${n===`low`?`selected`:``}>軽量</option></select></label>
      <button class="btn btn-ghost" data-action="tutorial">操作説明をもう一度</button>
      <button class="btn btn-primary" data-primary data-action="modalOk">閉じる</button>
      <p class="credit-lines">${this.credits.map(Ol).join(`<br>`)}</p>${Dl}</div></div>`)}showTutorial({onDone:e=null,onCancel:t=null}={}){this.#t(`<div class="modal" role="dialog" aria-modal="true" aria-label="操作説明"><div class="modal-card tutorial-card">
      <ul class="keys">
        <li><span class="keycaps"><kbd>W</kbd><kbd>S</kbd></span><span class="verb">進む・止まる</span></li>
        <li><span class="keycaps"><kbd>A</kbd><kbd>D</kbd></span><span class="verb">曲がる</span></li>
        <li><span class="keycaps"><kbd class="wide">Space</kbd></span><span class="verb">ジャンプ<small>空中でもう一回 = トリック</small></span></li>
        <li><span class="keycaps mouse">${El.mouse}</span><span class="verb"><b class="verb-key">クリック</b>コーヒーでブースト</span></li>
      </ul>
      <button class="btn btn-primary" data-primary data-action="modalOk">わかった</button></div></div>`,{onOk:e,onCancel:t})}showLoading(e=`読み込み中…`){let t=this.screen.querySelector(`.loading-status`);t?t.textContent=e:this.screen.innerHTML=`<section class="screen loading-screen"><div class="loading-card"><h1 class="logo">BISTRO KART</h1><div class="loading-dots"><i></i><i></i><i></i></div><p class="loading-status" role="status">${Ol(e)}</p></div></section>`}showError(e){this.screen.innerHTML=`<section class="screen"><div class="dialog"><h2>読み込めませんでした</h2><pre class="error-detail">${Ol(e)}</pre><button class="btn btn-primary" data-primary data-action="retry">もう一回</button></div></section>`}showTitle({muted:e=!0}={}){this.clearTransient(),this.screen.innerHTML=`<section class="screen title-screen">${Ml(e)}<div class="title-bottom"><h1 class="logo">BISTRO KART</h1><button class="btn btn-primary btn-lg" data-primary data-action="toSelect">あそぶ</button></div></section>`}showSelection({selected:e=`croissant`,muted:t=!0}={}){this.clearTransient();let n=wl.find(t=>t.id===e)||wl[0];this.screen.innerHTML=`<section class="screen select-screen">${Ml(t)}
      <h2 class="char-name" id="char-name">${Ol(n.name)}</h2>
      <button class="arrow arrow-left" data-action="cycle" data-arg="-1" aria-label="前のキャラ">${El.left}</button>
      <button class="arrow arrow-right" data-action="cycle" data-arg="1" aria-label="次のキャラ">${El.right}</button>
      <div class="select-bottom">
        <div class="driver-options" role="group" aria-label="キャラ">${this.order.map(e=>wl.find(t=>t.id===e)).map(t=>`<button class="driver-chip" data-driver="${t.id}" aria-pressed="${t.id===e}" aria-label="${t.name}" style="--racer:${t.color}"><span aria-hidden="true">${t.icon}</span></button>`).join(``)}</div>
        <button class="btn btn-primary btn-lg" data-primary data-action="start">このキャラでスタート</button>
      </div>
      <button class="back-link" data-action="toTitle"><kbd>Esc</kbd> 戻る</button></section>`}updateSelection(e){let t=wl.find(t=>t.id===e)||wl[0],n=this.screen.querySelector(`#char-name`);n&&(n.textContent=t.name,n.classList.remove(`name-pop`),n.offsetWidth,n.classList.add(`name-pop`)),this.screen.querySelectorAll(`[data-driver]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.driver===e)))}showRace({mode:e=`racing`,countdown:t=``,muted:n=!0}={}){this.clearTransient(),this.screen.innerHTML=`<section class="hud" aria-label="レース画面">
      <div class="hud-rank"><div class="rank-line"><strong id="hud-place">1</strong><span class="rank-unit">位</span><span class="rank-total">/4</span></div><div class="lap-line"><span id="hud-lap">LAP 1/2</span><span id="hud-time">00:00.00</span></div></div>
      <div class="route-cue"><span id="hud-direction">↑</span><small id="hud-turn"></small></div>
      <div class="map-card"><canvas id="minimap" width="240" height="168" aria-hidden="true"></canvas></div>
      <div class="boost-pill" id="hud-item" data-show="false">クリックでブースト</div>
      <div class="speed-value"><strong id="hud-speed">0</strong><span>km/h</span></div>
      <div class="boost-streaks" aria-hidden="true"></div></section>
      ${t===``?``:`<div class="countdown count-pop" role="status" data-go="${t===`GO!`}">${Ol(t)}</div>`}
      ${e===`paused`?`<section class="screen pause-screen">${Ml(n)}<div class="pause-buttons"><button class="btn btn-primary btn-lg" data-primary data-action="resume">再開</button><button class="btn btn-ghost btn-lg" data-action="retry">最初から</button><button class="btn btn-ghost btn-lg" data-action="menu">メニューへ</button></div></section>`:``}`,e===`paused`&&this.screen.querySelector(`[data-primary]`)?.focus()}showResults({rank:e=4,quip:t=!0,newBest:n=!1,rows:r=[],muted:i=!0}={}){this.clearTransient(),this.screen.innerHTML=`<section class="screen results-screen"><div class="results-panel">
      <p class="result-rank"><b>${e}</b>位</p>
      ${t?`<p class="result-quip" data-rank="${e}">${Ol(Tl[e]||Tl[4])}</p>`:``}
      ${n?`<p class="best-badge">ベスト更新！</p>`:``}
      <ol class="standings">${r.map((e,t)=>{let n=wl[e.index];return`<li class="${e.isPlayer?`your-result`:``}"><span class="st-rank">${t+1}</span><span class="st-icon" style="--racer:${n.color}" aria-hidden="true">${n.icon}</span><span class="st-name">${Ol(n.name)}</span><strong class="st-time">${e.time===null?`--:--.--`:kl(e.time)}</strong></li>`}).join(``)}</ol>
      <div class="btn-col"><button class="btn btn-primary btn-lg" data-primary data-action="retry">もう一回</button><button class="btn btn-ghost btn-lg" data-action="menu">キャラを変える</button></div></div></section>`}updateHud({place:e=1,lap:t=1,laps:n=2,elapsed:r=0,speed:i=0,item:a,progress:o,player:s,courseData:c}={}){let l=(e,t)=>{let n=this.screen.querySelector(`#${e}`);n&&n.textContent!==String(t)&&(n.textContent=t)};l(`hud-place`,e),l(`hud-lap`,`LAP ${Math.min(n,Math.max(1,t))}/${n}`),l(`hud-time`,kl(r)),l(`hud-speed`,Math.round(Math.abs(i)*3.6));let u=this.screen.querySelector(`#hud-item`);if(u&&a){let e=a.available&&!a.active;u.dataset.show!==String(e)&&(u.dataset.show=String(e)),this.root.classList.toggle(`is-boosting`,!!a.active)}if(c&&o&&s){let e=c.points,t=s.getPosition(),n=e[(o.nextGateIndex+10)%e.length],r=Math.atan2(-(n[0]-t[0]),-(n[2]-t[2]))-s.getYaw();r=Math.atan2(Math.sin(r),Math.cos(r)),l(`hud-direction`,Math.abs(r)<.2?`↑`:r>0?`↰`:`↱`),l(`hud-turn`,Math.abs(r)<.2?``:r>0?`左カーブ`:`右カーブ`)}}updateAction(e,t=!1){this.root.classList.toggle(`is-boosting`,!!t)}setCountdown(e){let t=this.screen.querySelector(`.countdown`);t&&(t.textContent=e,t.dataset.go=String(e===`GO!`),t.classList.remove(`count-pop`),t.offsetWidth,t.classList.add(`count-pop`))}removeCountdown(){this.screen.querySelector(`.countdown`)?.remove()}setAudioLabel(e){this.root.querySelectorAll(`[data-audio]`).forEach(t=>{t.dataset.off=String(e),t.setAttribute(`aria-pressed`,String(!e))})}recoveryFade(e,t=.18){let n=document.querySelector(`#recovery-fade`);n||(n=document.createElement(`div`),n.id=`recovery-fade`,document.body.append(n)),n.style.transition=`opacity ${t}s linear`,n.style.opacity=e?`1`:`0`}drawMinimap(e,t,n){let r=this.screen.querySelector(`#minimap`);if(!r||!e?.points?.length)return;let i=r.getContext(`2d`);if(!i)return;if(this.mapCache?.course!==e){let t=e.points.map(e=>e[0]),n=e.points.map(e=>e[2]);this.mapCache={course:e,minX:Math.min(...t),maxX:Math.max(...t),minZ:Math.min(...n),maxZ:Math.max(...n)}}let{minX:a,maxX:o,minZ:s,maxZ:c}=this.mapCache,l=r.width,u=r.height,d=Math.min((l-30)/Math.max(1,o-a),(u-26)/Math.max(1,c-s)),f=(e,t)=>[l/2+(e-(a+o)/2)*d,u/2-(t-(s+c)/2)*d];i.clearRect(0,0,l,u),i.lineJoin=`round`,i.lineCap=`round`,i.beginPath(),e.points.forEach((e,t)=>{let[n,r]=f(e[0],e[2]);t?i.lineTo(n,r):i.moveTo(n,r)}),i.closePath(),i.strokeStyle=`#2B2320`,i.lineWidth=6,i.stroke(),i.strokeStyle=`#FFF6E6`,i.lineWidth=2.2,i.stroke();let p=f(e.points[0][0],e.points[0][2]);i.fillStyle=`#F4C152`,i.fillRect(p[0]-3.5,p[1]-3.5,7,7),t.forEach((e,t)=>{let r=e.getPosition(),[a,o]=f(r[0],r[2]);i.save(),i.translate(a,o),t===n?(i.rotate(Math.atan2(Math.cos(e.getYaw()),-Math.sin(e.getYaw()))),i.beginPath(),i.moveTo(9,0),i.lineTo(-6,-6),i.lineTo(-2,0),i.lineTo(-6,6),i.closePath(),i.fillStyle=`#E5533D`,i.strokeStyle=`#FFF6E6`,i.lineWidth=2,i.stroke(),i.fill()):(i.beginPath(),i.arc(0,0,4.5,0,Math.PI*2),i.fillStyle=wl[t].color,i.fill(),i.strokeStyle=`#2B2320`,i.lineWidth=1.5,i.stroke()),i.restore()})}pop(e,t=800){let n=document.querySelector(`#pop-text`);n&&n.remove(),n=document.createElement(`div`),n.id=`pop-text`,n.className=`pop-text`,n.setAttribute(`aria-hidden`,`true`),n.textContent=e,n.style.animationDuration=`${t}ms`,this.root.append(n),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>n.remove(),t+50)}toast(e,t=1900){clearTimeout(this.toastTimer);let n=this.root.querySelector(`#hud-message`);n||(n=document.createElement(`div`),n.id=`hud-message`,n.className=`toast`,n.setAttribute(`role`,`status`),this.root.append(n)),n.textContent=e,this.toastTimer=setTimeout(()=>n.remove(),t)}},Y=Object.freeze({gravity:9,hopVelocity:2.25,rampVelocity:2,hopCooldown:.65,trickBoost:.9,ringBoost:.25,tumbleDuration:.6,tumbleCooldown:1.6,tumbleRecovery:.15,tumbleSpeedFactor:.55,rampWidth:.42,rampLength:.7,rampHeight:.07,rampMinSpeed:1.2,bumpWidth:.3,bumpLength:1.2,bumpHeight:.03,bumpVelocity:1.8,obstacleWidth:.22,obstacleLength:.22,obstacleHeight:.16,rampCount:4,bumpCount:6,obstacleCount:14,moverCount:4,obstacleOffsets:Object.freeze([.35,0,-.35]),obstacleSpacing:5,obstacleStraight:.06,moverStraight:.045,rampClearance:4,oppositeClearance:.45,moverMargin:.2,moverMinAmplitude:.2,moverPeriod:3.2,moverPhases:Object.freeze([0,.25,.5,.75]),tumbleCarRelative:1.4,tumbleCarSpeed:3,tumbleWallSpeed:3.4,tumbleObstacleSpeed:3,obstacleBounceSpeed:.6,obstaclePush:.06,obstaclePushStep:.02,obstacleBounceCooldown:.25,bigCount:0,megaLength:.9,megaHeight:.1,megaVelocity:2.6,megaMinForward:4,megaBoost:1.5,megaSearch:Object.freeze([655,835]),bigWidth:.6,bigLength:1.6,bigHeight:.16,bigVelocity:2.4,glideGravity:2.5,bigBoost:1.2,bigStraight:.04,bigClearanceBehind:6,bigClearanceAhead:6,bigMinSeparation:30,foodHeightMin:.16,foodHeightMax:.2,foodMaxWidth:.24,foodEmissive:.08,staticFoods:Object.freeze([`tomato`,`cheese`,`watermelon`,`donut-sprinkles`,`burger`,`pineapple`,`cake`]),moverFoods:Object.freeze([`loaf-round`,`pizza-box`])}),Pl=Object.freeze({body:3112417,border:16777215,arrow:16765471}),Fl=Object.freeze({tomato:14563632,cheese:16766023,watermelon:4170573,"donut-sprinkles":15900864,burger:13208124,pineapple:15909946,cake:16773584,"loaf-round":15895086,"pizza-box":14197598}),Il=`assets/props/`,Ll=new WeakMap,Rl=120;function zl(e){if(typeof document>`u`)return null;try{return new URL(Il+e,new URL(`./`,document.baseURI)).href}catch{return null}}function Bl(e){return!e||typeof document>`u`?Promise.reject(Error(`no browser`)):new za().loadAsync(e).then(e=>e.scene)}var Vl=e=>new U(...e),Hl=e=>{let t=q(e,0,1);return t*t*(3-2*t)},Ul=(e,t)=>(e%t+t)%t,Wl=class{constructor({scene:e,RAPIER:t,world:n,course:r,vehicles:i,loadModel:a=Bl}){this.scene=e,this.RAPIER=t,this.world=n,this.course=r,this.vehicles=i,this.metrics=Es(r),this.root=new w,this.root.name=`D37 jump and obstacle course`,this.geometries=[],this.materials=[],this.events=[],this.clock=0,this.disposed=!1,this.body=n&&t?n.createRigidBody(t.RigidBodyDesc.fixed()):null,this.loadModelFn=a,this.modelPromises=new Map,this.loadedModels=new Set,this.layoutFeatures(),this.megaRamp=this.chooseMega(),this.features=[...this.ramps,...this.bumps,...this.bigRamps,...this.megaRamp?[this.megaRamp]:[]],this.makeCourse(),this.updateMovers(0),e?.add(this.root),this.reset(),this.ready=this.loadModels()}sample(e){let t=this.metrics.cumulative,n=this.course.points.length,r=this.metrics.totalLength,i=Ul(e,r),a=0,o=n;for(;o-a>1;){let e=a+o>>1;t[e]<=i?a=e:o=e}let s=this.course.points[a],c=this.course.points[(a+1)%n],l=(i-t[a])/this.metrics.segmentLengths[a],u=Vl(c).sub(Vl(s));u.y=0,u.normalize();let d=Vl(s).lerp(Vl(c),l),f=new U(-u.z,0,u.x),p=this.course.raceTrack?.laneWidths,m=p?lt.lerp(p[a],p[(a+1)%n],l):this.course.halfWidth*2;return{position:d,tangent:u,right:f,yaw:Math.atan2(-u.x,-u.z),index:a,width:m}}distance(e,t){let n=Math.abs(e-t)%this.metrics.totalLength;return Math.min(n,this.metrics.totalLength-n)}inSpiral(e){let t=this.sample(e).index;return t>=Y.megaSearch[0]&&t<=Y.megaSearch[1]}straightAt(e,t,n=!1){let r=this.sample(e-3),i=this.sample(e+3);if(Math.acos(q(r.tangent.dot(i.tangent),-1,1))/6>t)return!1;let a=this.course.raceTrack?.curvatures;if(a&&Math.abs(a[this.sample(e).index])>t)return!1;if(n&&a){for(let e=r.index;e<=i.index;e++)if(Math.abs(a[e])>t)return!1}return!0}*candidateSites(e,t){for(let n=e;n<this.metrics.totalLength-15;n+=t)for(let e=0;e<=16;e+=2)for(let t of e?[1,-1]:[1])yield n+e*t;yield*this.metrics.cumulative.slice(0,-1)}nearBig(e,t){return(this.bigRamps??[]).some(n=>e+t+Y.bigClearanceBehind>n.s&&e<n.s+n.length+Y.bigClearanceAhead)}bigRuns(){let e=this.metrics.totalLength,t=[],n=null,r=null;for(let i=15;i<=e-15;i+=1)!this.inSpiral(i)&&!this.inSpiral(i+Y.bigLength)&&this.straightAt(i,Y.bigStraight,!0)&&this.sample(i).width>=.85?(n===null&&(n=i),r=i):n!==null&&(t.push({start:n,end:r}),n=null);n!==null&&t.push({start:n,end:r}),t.sort((e,t)=>t.end-t.start-(e.end-e.start)||e.start-t.start);let i=[];for(let e of t){if(i.length===Y.bigCount)break;i.every(t=>this.distance((t.start+t.end)/2,(e.start+e.end)/2)>=Y.bigMinSeparation)&&i.push(e)}return i}chooseMega(){let e=this.course.points,[t,n]=Y.megaSearch;if(e.length<=n)return null;let r=t;for(let i=t;i<=n;i++)e[i][1]>e[r][1]&&(r=i);let i=this.metrics.cumulative[r],a=Y.megaLength,o=i-a,s=this.sample(o);return{id:`mega`,kind:`mega`,s:o,offset:0,width:Math.min(s.width,this.sample(i).width)-.02,length:a,height:Y.megaHeight,crestIndex:r,start:s.position.clone(),tangent:s.tangent,right:s.right,yaw:s.yaw,grade:(this.sample(o+a).position.y-s.position.y)/a}}chooseBigRamps(e,t){return e.map((e,n)=>{let r=t?.[n]??Math.round((e.start+e.end)/2),i=this.sample(r),a=Y.bigLength;return{id:`big-`+n,kind:`bigramp`,s:r,offset:0,width:Y.bigWidth,length:a,height:Y.bigHeight,runLength:e.end-e.start,start:i.position.clone(),tangent:i.tangent,right:i.right,yaw:i.yaw,grade:(this.sample(r+a).position.y-i.position.y)/a}})}layoutFeatures(){let e=this.bigRuns(),t=e.map(e=>Math.round((e.start+e.end)/2)),n=t=>(this.bigRamps=this.chooseBigRamps(e,t),this.ramps=this.chooseRamps(),this.bumps=this.chooseBumps(),this.movers=this.chooseMovers(),this.obstacles=this.chooseObstacles(),(this.ramps.length===Y.rampCount)+(this.bumps.length===Y.bumpCount)+this.obstacles.length+this.movers.length),r=Y.obstacleCount+Y.moverCount+2,i=Ll.get(this.course.points);if(i){n(i);return}let a=null,o=-1,s=e.map(e=>{let t=[];for(let n=e.start;n<=e.end-3;n+=1)t.push(n);return t}),c=[],l=(t,n)=>{if(t===e.length)c.push(n);else for(let e of s[t])l(t+1,[...n,e])};l(0,[]);let u=e=>e.reduce((e,n,r)=>e+Math.abs(n-t[r]),0);c.sort((e,t)=>u(e)-u(t)||e[0]-t[0]||(e[1]??0)-(t[1]??0));for(let e of[t,...c].slice(0,Rl)){let t=n(e);if(t>o&&(o=t,a=e),t>=r)break}o<r&&n(a),Ll.set(this.course.points,a)}chooseRamps(){let e=this.metrics.totalLength,t=[];for(let n of this.candidateSites(22,Math.max(30,e/Y.rampCount))){if(t.length===Y.rampCount)break;if(n<15||n>e-12||t.some(e=>this.distance(e.s,n)<34)||this.inSpiral(n)||this.inSpiral(n+Y.rampLength+1.9)||this.nearBig(n,Y.rampLength))continue;let r=this.sample(n-3),i=this.sample(n),a=this.sample(n+3),o=Math.acos(q(r.tangent.dot(a.tangent),-1,1))/6,s=Math.min(r.width,i.width,a.width);if(o>.075||!this.straightAt(n,.075)||s<.85||Math.abs(a.position.y-r.position.y)/6>.02)continue;let c=i.position.clone(),l={id:t.length,kind:`ramp`,s:n,offset:0,width:s-.02,length:Y.rampLength,height:Y.rampHeight,start:c,tangent:i.tangent,right:i.right,yaw:i.yaw,grade:(this.sample(n+Y.rampLength).position.y-i.position.y)/Y.rampLength};l.ring=l.start.clone().addScaledVector(l.tangent,l.length+1.9),l.ring.y=this.sample(l.s+l.length+1.9).position.y+.27,t.push(l)}return t}chooseBumps(){let e=[],t=this.metrics.totalLength;for(let n of this.candidateSites(45,Math.max(40,t/Y.bumpCount))){if(e.length===Y.bumpCount)break;if(n<15||n>t-15||[...this.ramps,...e].some(e=>this.distance(e.s,n)<13)||this.inSpiral(n)||this.inSpiral(n+Y.bumpLength)||this.nearBig(n,Y.bumpLength))continue;let r=this.sample(n-3),i=this.sample(n),a=this.sample(n+3);if(!this.straightAt(n,.045)||Math.min(r.width,i.width,a.width)<Y.bumpWidth||Math.abs(a.position.y-r.position.y)/6>.015)continue;let o=(e.length%2?1:-1)*Math.min(.36,i.width/2-Y.bumpWidth/2-.14);e.push({id:`bump-`+e.length,kind:`bump`,s:n,offset:o,width:Y.bumpWidth,length:Y.bumpLength,height:Y.bumpHeight,start:i.position.clone().addScaledVector(i.right,o),tangent:i.tangent,right:i.right,yaw:i.yaw,grade:(this.sample(n+Y.bumpLength).position.y-i.position.y)/Y.bumpLength})}return e}boxSites(){let e=this.metrics.totalLength,t=[];for(let n=0;n<e;n+=.5)t.push(n);return t}boxSiteOk(e,t){let n=this.metrics.totalLength,r=Y.obstacleLength/2;return!(e<15||e>n-15||this.inSpiral(e-r)||this.inSpiral(e+r)||t.some(t=>this.distance(t.s,e)<Y.obstacleSpacing)||this.ramps.some(t=>e>t.s-Y.rampClearance-r&&e<t.s+t.length+Y.rampClearance+r)||this.nearBig(e-r,Y.obstacleLength)||this.bumps.some(t=>this.distance(t.s+t.length/2,e)<(t.length+Y.obstacleLength)/2))}chooseObstacles(){let e=[],t=this.metrics.totalLength,n=Y.obstacleCount,r=Y.obstacleOffsets,i=this.boxSites();for(let a=0;a<n;a++){let o=(a+.5)*t/n,s=[...i].sort((e,t)=>this.distance(e,o)-this.distance(t,o)||e-t),c=null;for(let t=0;t<r.length&&!c;t++){let n=r[(a+t)%r.length];for(let t of s){if(!this.boxSiteOk(t,[...e,...this.movers])||!this.straightAt(t,Y.obstacleStraight,!0))continue;let r=this.sample(t),i=Math.min(this.sample(t-.3).width,r.width,this.sample(t+.3).width)/2,o=n*i,s=n===0?i-Y.obstacleWidth/2:i+Math.abs(o)-Y.obstacleWidth/2;if(!(s<Y.oppositeClearance||Math.abs(o)+Y.obstacleWidth/2>i)){c={id:`obstacle-`+a,kind:`obstacle`,food:Y.staticFoods[a%Y.staticFoods.length],s:t,offset:o,factor:n,width:Y.obstacleWidth,length:Y.obstacleLength,height:Y.obstacleHeight,oppositeClearance:s,start:r.position.clone().addScaledVector(r.right,o),tangent:r.tangent,right:r.right,yaw:r.yaw};break}}}c&&e.push(c)}return e}chooseMovers(){let e=[],t=this.metrics.totalLength,n=Y.moverCount,r=[];for(let i=0;i<n;i++){let a=(i+.25)*t/n,o=this.boxSites().sort((e,t)=>this.distance(e,a)-this.distance(t,a)||e-t);for(let t of o){if(!this.boxSiteOk(t,r)||!this.straightAt(t,Y.moverStraight,!0))continue;let n=this.sample(t),a=Math.min(this.sample(t-.3).width,n.width,this.sample(t+.3).width)/2-Y.moverMargin;if(a<Y.moverMinAmplitude)continue;let o={id:`mover-`+i,kind:`obstacle`,moving:!0,food:Y.moverFoods[i%Y.moverFoods.length],s:t,offset:0,amplitude:a,phase:Y.moverPhases[i%4],period:Y.moverPeriod,width:Y.obstacleWidth,length:Y.obstacleLength,height:Y.obstacleHeight,base:n.position.clone(),start:n.position.clone(),tangent:n.tangent,right:n.right,yaw:n.yaw};e.push(o),r.push(o);break}}return e}moverOffset(e,t){return e.amplitude*Math.sin(Math.PI*2*(t/e.period+e.phase))}material(e){let t=new ye(e);return this.materials.push(t),t}mesh(e,t,n){this.geometries.push(e);let r=new L(e,t);return r.name=n,r.receiveShadow=!0,this.root.add(r),r}makeCourse(){let e=this.material({color:Pl.body,roughness:.55,metalness:.05}),t=this.material({color:16765282,emissive:13138196,emissiveIntensity:.55,roughness:.32}),n=this.material({color:16173129,roughness:.8}),r=this.material({color:2503740,roughness:.8});this.decor={white:this.material({color:Pl.border,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2}),yellow:this.material({color:Pl.arrow,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-3}),pole:this.material({color:15658734,roughness:.6}),dark:this.material({color:2236962,roughness:.7})},this.flagSlots=[];for(let n of[...this.ramps,...this.bigRamps,...this.megaRamp?[this.megaRamp]:[]]){let r=n.width/2,i=n.length,a=n.height,o=n.grade*i,s=[-r,0,0,r,0,0,-r,o+a,-i,r,o+a,-i,-r,o,-i,r,o,-i],c=[0,1,2,1,3,2,2,3,4,3,5,4,0,2,4,1,5,3,0,4,1,1,4,5],l=new V;if(l.setAttribute(`position`,new te(s,3)),l.setIndex(c),l.computeVertexNormals(),l.applyMatrix4(new Je().compose(n.start,new he().setFromAxisAngle(new U(0,1,0),n.yaw),new U(1,1,1))),this.mesh(l,e,(n.kind===`mega`?`MEGA JUMP ramp `:n.kind===`bigramp`?`Big jump ramp `:`Blue jump ramp `)+n.id),this.body&&this.world.createCollider(this.RAPIER.ColliderDesc.trimesh(new Float32Array(l.attributes.position.array),new Uint32Array(l.index.array)).setFriction(.25),this.body),this.decorateRamp(n),n.kind===`ramp`){let e=this.mesh(new je(.28,.012,8,40),t,`Air ring `+n.id);e.position.copy(n.ring),e.rotation.y=n.yaw,n.ringMesh=e}}for(let e of this.bumps){let t=e.width/2,i=e.length,a=e.height,o=e.grade*i,s=[-t,0,0,t,0,0,-t,o/2+a,-i/2,t,o/2+a,-i/2,-t,o,-i,t,o,-i],c=[0,1,2,1,3,2,2,3,4,3,5,4,0,2,4,1,5,3,0,4,1,1,4,5],l=new V;l.setAttribute(`position`,new te(s,3)),l.setIndex(c),l.computeVertexNormals(),l.applyMatrix4(new Je().compose(e.start,new he().setFromAxisAngle(new U(0,1,0),e.yaw),new U(1,1,1))),this.mesh(l,n,`Physical jumpable speed bump `+e.id),this.body&&this.world.createCollider(this.RAPIER.ColliderDesc.trimesh(new Float32Array(l.attributes.position.array),new Uint32Array(l.index.array)).setFriction(.25),this.body);for(let t=0;t<4;t++){let n=.16+t*.25,o=e.start.clone().addScaledVector(e.tangent,n);o.y+=e.grade*n+a*(1-Math.abs(n-i/2)/(i/2))+.002;let s=this.mesh(new at(e.width*.82,.003,.065),r,`Bump warning stripe`);s.position.copy(o),s.rotation.set(Math.atan(e.grade+(n<i/2?2*a/i:-2*a/i)),e.yaw,0,`YXZ`)}}for(let e of this.obstacles){let{width:t,length:n,height:r}=e,i;e.food===`cheese`?(i=new V,i.setAttribute(`position`,new te([-t/2,-r/2,n/2,t/2,-r/2,n/2,-t/2,r/2,-n/2,t/2,r/2,-n/2,-t/2,-r/2,-n/2,t/2,-r/2,-n/2],3)),i.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,0,2,4,1,5,3,0,4,1,1,4,5]),i.computeVertexNormals()):i=e.food===`tomato`?new c(t/2,t/2,r,16):new at(t,r,n);let a=this.mesh(i,this.material({color:Fl[e.food]??16766023,roughness:.7}),`Food obstacle `+e.id+` `+e.food);if(a.position.copy(e.start),a.position.y+=r/2,a.rotation.y=e.yaw,a.castShadow=!0,e.mesh=a,this.body){let i=e.food===`tomato`?this.RAPIER.ColliderDesc.cylinder(r/2,t/2):this.RAPIER.ColliderDesc.cuboid(t/2,r/2,n/2);e.collider=this.world.createCollider(i.setTranslation(a.position.x,a.position.y,a.position.z).setRotation({x:0,y:Math.sin(e.yaw/2),z:0,w:Math.cos(e.yaw/2)}).setFriction(.25),this.body),e.collider.userData={kind:`obstacle`,id:e.id}}}this.makeMovers(),this.world?.propagateModifiedBodyPositionsToColliders()}decorateRamp(e){let t=e.kind===`bigramp`||e.kind===`mega`,n=e.width,r=e.length,i=Math.atan(e.grade+e.height/r),a=r/Math.cos(i),o=.016,c=new w;c.name=`Ramp markings `+e.id,c.position.copy(e.start),c.rotation.set(i,e.yaw,0,`YXZ`),this.root.add(c);let l=(e,t,n,r,i,a)=>{this.geometries.push(e);let o=new L(e,t);return o.position.set(n,r,i),o.name=a,c.add(o),o};l(new at(o,.004,a),this.decor.white,-(n/2-o/2),.002,-a/2,`Ramp white border`),l(new at(o,.004,a),this.decor.white,n/2-o/2,.002,-a/2,`Ramp white border`),l(new at(n,.004,o),this.decor.white,0,.002,-.016/2,`Ramp white border`),l(new at(n,.004,o),this.decor.white,0,.002,-a+o/2,`Ramp white border`);let u=n*(t?.66:.62),d=t?.17:.12,f=t?.07:.045,p=new Ut;p.moveTo(-u/2,-d/2),p.lineTo(0,d/2),p.lineTo(u/2,-d/2),p.lineTo(u/2,-d/2-f),p.lineTo(0,d/2-f),p.lineTo(-u/2,-d/2-f),p.closePath();let m=new s(p);m.rotateX(-Math.PI/2),this.geometries.push(m);for(let e of t?[.26,.5,.74]:[.28,.5,.72]){let t=new L(m,this.decor.yellow);t.position.set(0,.004,-a*e),t.name=`Ramp yellow chevron`,c.add(t)}this.makeGate(e)}makeGate(e){let t=e.kind===`mega`,n=t?.95:.75,r=e.width/2+.03,i=new w;i.name=(t?`MEGA JUMP gate `:`JUMP gate `)+e.id;let a=this.decor.gateYellow??(this.decor.gateYellow=this.material({color:Pl.arrow,roughness:.45,metalness:.05}));for(let e of[-1,1]){let t=new c(.012,.012,n,8);this.geometries.push(t);let o=new L(t,a);o.position.set(e*r,n/2,0),o.name=`Jump gate post`,i.add(o)}let o=new at(r*2+.03,.025,.025);this.geometries.push(o);let s=new L(o,a);s.position.y=n,s.name=`Jump gate crossbar`,i.add(s);let l=t?`MEGA JUMP`:`JUMP ▲`,u=Math.min(e.width*.8,.9),d=t?.2:.13,f=null;if(typeof document<`u`)try{let e=document.createElement(`canvas`);e.width=512,e.height=Math.round(512*d/u);let t=e.getContext(`2d`);t.fillStyle=`#2f7de1`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#ffffff`,t.lineWidth=8,t.strokeRect(4,4,e.width-8,e.height-8),t.fillStyle=`#ffffff`,t.font=`900 `+Math.round(e.height*.62)+`px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(l,e.width/2,e.height*.54),f=new gt(e),f.colorSpace=y,this.textures=[...this.textures??[],f]}catch{f=null}let p=this.material(f?{map:f,roughness:.6,side:2}:{color:Pl.body,roughness:.6,side:2}),m=new oe(u,d);this.geometries.push(m);let h=new L(m,p);h.name=t?`MEGA JUMP sign`:`JUMP sign`,h.position.y=n-.09,i.add(h);let g=.03,_=Math.max(1,Math.floor(e.width/g)),v=new oe(g,g);v.rotateX(-Math.PI/2),this.geometries.push(v);for(let t=0;t<_;t++)for(let n=0;n<2;n++){let r=new L(v,(t+n)%2?this.decor.white:this.decor.dark);r.position.set(-e.width/2+g*(t+.5),.003,.1-g*(n+.5)),r.name=`Jump checker strip`,i.add(r)}i.position.copy(e.start).addScaledVector(e.tangent,-.1),i.position.y+=-e.grade*.1,i.rotation.y=e.yaw,this.root.add(i),e.gate=i}makeArch(e){let t=new w;t.name=`BIG JUMP arch `+e.id;let n=this.material({color:Pl.arrow,roughness:.45,metalness:.05}),r=e.width/2+.07,i=.028,a=new je(r,i,8,32,Math.PI);this.geometries.push(a);let o=new L(a,n);o.position.y=.3,t.add(o);for(let e of[-1,1]){let a=new L(new c(i,i,.3,8),n);a.position.set(e*r,.15,0),this.geometries.push(a.geometry),t.add(a)}let s=null;if(typeof document<`u`)try{let e=document.createElement(`canvas`);e.width=512,e.height=160;let t=e.getContext(`2d`);t.fillStyle=`#2f7de1`,t.fillRect(0,0,512,160),t.strokeStyle=`#ffffff`,t.lineWidth=10,t.strokeRect(5,5,502,150),t.fillStyle=`#ffd21f`,t.font=`bold 92px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`BIG JUMP`,256,86),s=new gt(e),s.colorSpace=y,this.textures=[...this.textures??[],s]}catch{s=null}let l=this.material(s?{map:s,roughness:.6,side:2}:{color:Pl.body,roughness:.6,side:2}),u=new L(new oe(.5,.156),l);u.name=`BIG JUMP sign`,u.position.y=.3+r*.55,this.geometries.push(u.geometry),t.add(u),t.position.copy(e.start).addScaledVector(e.tangent,.25),t.position.y+=e.grade*.25,t.rotation.y=e.yaw,this.root.add(t),e.arch=t}loadProp(e){return this.modelPromises.has(e)||this.modelPromises.set(e,(async()=>{try{let t=await this.loadModelFn(zl(e)??Il+e);return!t||this.disposed?null:(t.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0,this.geometries.push(t.geometry),(Array.isArray(t.material)?t.material:[t.material]).forEach(t=>{t&&!this.loadedModels.has(t)&&(this.loadedModels.add(t),this.materials.push(t),e.startsWith(`food/`)&&(t.map?(t.emissive=new I(16777215),t.emissiveMap=t.map):t.color&&(t.color.offsetHSL(0,.08,0),t.emissive=t.color.clone()),t.emissiveIntensity=Y.foodEmissive))}))}),t)}catch{return null}})()),this.modelPromises.get(e)}fitModel(e,t,n){let r=e.clone(!0),i=new Le().setFromObject(r).getSize(new U),a=t/Math.max(i.y,1e-6),o=Math.max(i.x,i.z)*a;o>n&&(a*=n/o),r.scale.multiplyScalar(a);let s=new Le().setFromObject(r),c=s.getCenter(new U);r.position.set(-c.x,-s.min.y,-c.z);let l=new w;return l.add(r),l.userData.height=s.getSize(new U).y,l}async loadModels(){let e=[];return this.flagSlots.length&&e.push(this.loadProp(`ramp/flagCheckersSmall.glb`).then(e=>{if(e&&!this.disposed)for(let t of this.flagSlots){let n=this.fitModel(e,.24,.3);n.name=`Kenney flagCheckersSmall`,t.anchor.add(n),t.fallback.visible=!1,t.model=n}})),this.obstacles.forEach((t,n)=>e.push(this.loadProp(`food/`+t.food+`.glb`).then(e=>{if(!e||this.disposed||!t.mesh)return;let r=Y.foodHeightMin+(Y.foodHeightMax-Y.foodHeightMin)*[.5,1,0,.75,.25][n%5],i=this.fitModel(e,r,Y.foodMaxWidth);i.name=`Food model `+t.id+` `+t.food,i.position.copy(t.start),i.rotation.y=t.yaw,this.root.add(i),t.model=i,t.visualHeight=i.userData.height,t.mesh.visible=!1}))),this.movers.forEach(t=>e.push(this.loadProp(`food/`+t.food+`.glb`).then(e=>{if(!e||this.disposed||!t.mesh)return;let n=new w;if(n.name=`Food model `+t.id+` `+t.food,n.position.y=-t.height/2,t.food===`pizza-box`){let r=this.fitModel(e,.04,.34).userData.height,i=Math.max(1,Math.round(t.height/r));for(let r=0;r<i;r++){let a=this.fitModel(e,.04,.34);a.position.y=r*t.height/i,a.rotation.y=r%2?.18:-.12,n.add(a)}n.userData.height=t.height}else{let t=this.fitModel(e,.18,Y.foodMaxWidth);n.add(t),n.userData.height=t.userData.height}t.mesh.add(n),t.model=n,t.visualHeight=n.userData.height,t.fallback?.forEach(e=>{e.visible=!1})}))),await Promise.all(e),{flags:this.flagSlots.filter(e=>e.model).length,foods:this.obstacles.filter(e=>e.model).length,movers:this.movers.filter(e=>e.model).length}}makeMovers(){let e=this.material({color:16774102,roughness:.6});for(let t of this.movers){let{width:n,length:r,height:i}=t,a=new w,o=this.material({color:Fl[t.food]??15895086,roughness:.7,metalness:.05});a.name=`Moving bread box `+t.id;let c=new L(new at(n,i,r),o);c.castShadow=!0,c.receiveShadow=!0,this.geometries.push(c.geometry),a.add(c);let l=new Ut,u=n*.4,d=i*.12,f=n*.16;l.moveTo(-u,0),l.lineTo(-u+f,f*.9),l.lineTo(-u+f,d),l.lineTo(u-f,d),l.lineTo(u-f,f*.9),l.lineTo(u,0),l.lineTo(u-f,-f*.9),l.lineTo(u-f,-d),l.lineTo(-u+f,-d),l.lineTo(-u+f,-f*.9),l.lineTo(-u,0);let p=new s(l);this.geometries.push(p);let m=new L(p,e);m.rotation.x=-Math.PI/2,m.position.y=i/2+.001,m.name=`Mover arrow`,a.add(m);for(let t of[-1,1]){let r=new L(p,e);r.rotation.y=t>0?Math.PI/2:-Math.PI/2,r.position.x=t*(n/2+.001),r.scale.setScalar(.8),r.name=`Mover arrow`,a.add(r)}a.rotation.y=t.yaw,this.root.add(a),t.mesh=a,t.fallback=a.children.slice(),this.body&&(t.rigid=this.world.createRigidBody(this.RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(t.start.x,t.start.y+i/2,t.start.z).setRotation({x:0,y:Math.sin(t.yaw/2),z:0,w:Math.cos(t.yaw/2)})),t.collider=this.world.createCollider(this.RAPIER.ColliderDesc.cuboid(n/2,i/2,r/2).setFriction(.25),t.rigid),t.collider.userData={kind:`obstacle`,id:t.id,moving:!0})}}updateMovers(e,t=!1){for(let n of this.movers??[])if(n.offset=this.moverOffset(n,e),n.start.copy(n.base).addScaledVector(n.right,n.offset),n.mesh?.position.set(n.start.x,n.start.y+n.height/2,n.start.z),n.rigid){let e={x:n.start.x,y:n.start.y+n.height/2,z:n.start.z};t&&n.rigid.setTranslation(e,!0),n.rigid.setNextKinematicTranslation(e)}}newState(e){return{height:0,verticalSpeed:0,airborne:!1,roll:0,pitch:0,bounce:0,boostRemaining:0,tumbleRemaining:0,tumbleRecoveryRemaining:0,tumbleCause:null,finished:!1,combo:0,comboRemaining:0,hopCooldown:0,hopRequested:!1,contactCooldown:0,airTime:0,flightDuration:0,hasTrick:!1,trickStart:0,ringTaken:!1,rampId:null,lastRampId:null,lastRampU:-1/0,poseVersion:e.poseVersion,trickEligible:!1,tumbleSign:1,lastWallImpactTime:null,bigJump:!1,mega:!1,absY:0,glided:!1,bounceCooldown:0,pushRemaining:0,pushX:0,pushZ:0}}reset(){this.updateMovers(0,!0),this.states=this.vehicles.map(e=>this.newState(e)),this.events=[],this.clock=0,this.stats={jumps:0,tricks:0,landings:0,rings:0,tumbles:0,bumps:0,hops:0,bigJumps:0,glides:0,obstacleBounces:0,tumblesByCause:{car:0,wall:0,obstacle:0}}}getState(e){return this.states[e]??null}requestHop(e){let t=this.states[e];return!t||t.finished||t.airborne||t.hopCooldown>0||t.tumbleRemaining>0?!1:(t.hopRequested=!0,!0)}launch(e,t,n,r=0,i=null){e.height=r,e.verticalSpeed=n,e.airborne=!0,e.airTime=0,e.hasTrick=!1,e.ringTaken=!1,e.roll=0,e.rampId=i,e.bumpFlight=!1,e.bigJump=!1,e.mega=!1,e.glided=!1,e.flightDuration=(n+Math.sqrt(n*n+2*Y.gravity*r))/Y.gravity,e.hopCooldown=Y.hopCooldown,e.trickEligible=!1,this.stats.jumps++,this.events.push({type:`jump`,vehicleIndex:t.index,rampId:i})}trick(e,t){return!e.airborne||e.hasTrick||e.airTime<.07||e.airTime>e.flightDuration*.85?!1:(e.hasTrick=!0,e.trickStart=e.airTime,e.trickEligible=!1,this.stats.tricks++,this.events.push({type:`trick`,vehicleIndex:t.index}),!0)}finishLanding(e,t){let n=e.hasTrick?Y.trickBoost+(e.ringTaken?Y.ringBoost:0):e.ringTaken?Y.ringBoost:0;e.bigJump&&(n=Math.max(n,e.mega?Y.megaBoost:Y.bigBoost)),e.height=0,e.verticalSpeed=0,e.airborne=!1,e.roll=0,e.pitch=0,e.trickEligible=!1,e.hopCooldown=Y.hopCooldown,e.bumpFlight=!1,n&&(e.combo=Math.min(5,e.combo+1),e.comboRemaining=8,e.boostRemaining=Math.max(e.boostRemaining,n)),this.stats.landings++,this.events.push({type:`landing`,vehicleIndex:t.index,quality:e.hasTrick?`nice`:e.ringTaken?`ring`:`plain`,boostSeconds:n,combo:e.combo,big:e.bigJump,mega:e.mega}),e.mega=!1}step(e,{running:t,playerIndex:n,actionPressed:r=!1,actionHeld:i=!1,progresses:a=[],worldSeconds:o}={}){if(this.disposed||!t)return[];let s=q(Number.isFinite(e)?e:0,0,.1);if(!s)return[];this.clock=Number.isFinite(o)?o:this.clock+s,this.updateMovers(this.clock);let c=this.events;return this.events=[],this.vehicles.forEach((e,t)=>{let o=this.states[t];o.poseVersion!==e.poseVersion&&(o=this.newState(e),this.states[t]=o),o.finished=a[t]?.finishedAt!=null;for(let e of[`boostRemaining`,`comboRemaining`,`hopCooldown`,`contactCooldown`,`tumbleRecoveryRemaining`,`bounceCooldown`])o[e]=Math.max(0,o[e]-s),o[e]<1e-9&&(o[e]=0);o.comboRemaining||(o.combo=0),o.tumbleRemaining>0?(o.tumbleRemaining=Math.max(0,o.tumbleRemaining-s),o.tumbleRemaining<1e-9?(o.tumbleRemaining=0,o.tumbleRecoveryRemaining=Y.tumbleRecovery,o.roll=0,o.bounce=0):this.tumblePose(o)):o.bounce=0;let c=t===n&&r,l=o.hopRequested;o.hopRequested=!1;let u=e.getPosition(),d=t===n&&i===!0,f=this.overlappingObstacle(e);if(f&&(e.getForwardSpeed()>=Y.tumbleObstacleSpeed?this.beginTumble(e,`obstacle`):this.bounceFromObstacle(e,f)),this.applyPush(e,o),o.airborne){o.airTime+=s,o.trickEligible=!o.hasTrick&&o.airTime>=.07&&o.airTime<=o.flightDuration*.85;let r=t<n?t:t-1,i=t!==n&&o.airTime>=.17&&(r!==2||(a[t]?.completedLaps??0)%2==0);!o.finished&&o.tumbleRemaining<=0&&(c||i)&&this.trick(o,e);let l=o.bigJump&&(d||o.mega&&t!==n)&&o.verticalSpeed<0;l&&!o.glided&&(o.glided=!0,this.stats.glides++,this.events.push({type:`glide`,vehicleIndex:t}));let f=l?Y.glideGravity:Y.gravity;if(o.verticalSpeed-=f*s,o.mega){o.absY+=o.verticalSpeed*s;let e=a[t]?.progressDistance;o.height=Number.isFinite(e)?o.absY-this.sample(e).position.y:o.height+o.verticalSpeed*s}else o.height+=o.verticalSpeed*s;if(o.bigJump){let e=o.verticalSpeed,t=Math.max(0,o.height);o.flightDuration=o.airTime+(e+Math.sqrt(e*e+2*f*t))/f}if(o.tumbleRemaining<=0&&o.hasTrick?o.roll=Math.PI*2*Hl((o.airTime-o.trickStart)/(o.bigJump?.55:Math.max(.05,o.flightDuration-o.trickStart-.015))):o.tumbleRemaining<=0&&o.bumpFlight&&(o.roll=o.tumbleSign*Math.PI*2*Hl(o.airTime/o.flightDuration)),o.pitch=q(o.verticalSpeed*.025,-.07,.07),!o.ringTaken){for(let e of this.ramps)if(Math.hypot(u[0]-e.ring.x,u[2]-e.ring.z)<.34&&Math.abs(u[1]-e.ring.y)<.3){o.ringTaken=!0,this.stats.rings++,this.events.push({type:`ring`,vehicleIndex:t,rampId:e.id});break}}o.height<=0&&o.verticalSpeed<0&&this.finishLanding(o,e),o.tumbleRemaining>0&&this.tumblePose(o);return}if(o.finished){o.height=0,o.verticalSpeed=0,o.pitch=0;return}let p=null,m=0;for(let e of this.features){let t=u[0]-e.start.x,n=u[2]-e.start.z,r=t*e.tangent.x+n*e.tangent.z,i=t*e.right.x+n*e.right.z,a=this.sample(e.s+q(r,0,e.length)).position.y;if(r>=-K.halfLength&&r<=e.length+.16&&Math.abs(i)<e.width/2+K.halfWidth&&Math.abs(u[1]-a)<.35){p=e,m=r;break}}if(p){let n=p.kind===`bump`,r=p.kind===`mega`,i=p.kind===`bigramp`||r,a=n?p.length/2:p.length,s=o.lastRampId===p.id&&o.lastRampU<a&&m>=a,c=p.kind===`bump`?Math.max(0,1-Math.abs(m-a)/a):q(m/p.length,0,1),l=p.kind===`bump`?(m<a?1:-1)*p.height/a:p.height/p.length;if(o.height=p.height*c,o.verticalSpeed=l*Math.max(0,e.getForwardSpeed()),o.pitch=m>=0&&m<p.length?Math.atan(l):0,o.lastRampId=p.id,o.lastRampU=m,s&&e.getForwardSpeed()>=(n?2.4:r?.3:Y.rampMinSpeed)&&o.tumbleRemaining<=0){this.launch(o,e,n?Y.bumpVelocity:r?Y.megaVelocity:i?Y.bigVelocity:Y.rampVelocity,p.height,p.id),r&&(o.mega=!0,o.absY=this.sample(p.s+p.length).position.y+p.height,o.flightDuration=1.2,e.motion.speed=Math.max(e.motion.speed,Y.megaMinForward)),i&&(o.bigJump=!0,this.stats.bigJumps++,this.events.push({type:`bigjump`,vehicleIndex:t,rampId:p.id,mega:r})),p.kind===`bump`&&(o.bumpFlight=!0,o.tumbleSign=t%2?1:-1,e.motion.speed*=.9,this.stats.bumps++,this.events.push({type:`bump`,vehicleIndex:t}));return}p.kind!==`bump`&&m>p.length+.08&&e.getForwardSpeed()<1.8&&(o.height=Math.max(0,p.height-(m-p.length)*.6),o.verticalSpeed=-.6*Math.max(0,e.getForwardSpeed()))}else o.height=0,o.verticalSpeed=0,o.pitch=0,o.lastRampId=null,o.lastRampU=-1/0;(c||l)&&o.hopCooldown<=0&&o.tumbleRemaining<=0&&(this.launch(o,e,Y.hopVelocity,o.height),this.stats.hops++,this.events.push({type:`hop`,vehicleIndex:t}))}),[...c,...this.events.splice(0)]}tumblePose(e){let t=1-e.tumbleRemaining/Y.tumbleDuration;e.roll=e.tumbleSign*Math.PI*2*Hl(t),e.bounce=.1*Math.sin(Math.PI*t)}beginTumble(e,t,n=1){let r=this.states[e.index];return!r||r.finished||r.tumbleRemaining>0||r.contactCooldown>1e-9?!1:(r.tumbleRemaining=Y.tumbleDuration,r.contactCooldown=Y.tumbleCooldown,r.tumbleRecoveryRemaining=0,r.tumbleSign=n,r.tumbleCause=t,r.hasTrick=!1,r.trickEligible=!1,r.hopRequested=!1,e.motion.speed*=Y.tumbleSpeedFactor,this.stats.tumbles++,this.stats.tumblesByCause[t]++,this.events.push({type:`tumble`,vehicleIndex:e.index,cause:t}),!0)}overlappingObstacle(e,t=!1){let n=t?e.getPlannedPose?.():null,r=e.getPosition(),i=n?.position??[r[0],r[1]+K.centerHeight,r[2]],a=n?.yaw??e.getYaw?.()??0,o=[Math.cos(a),-Math.sin(a)],s=[-Math.sin(a),-Math.cos(a)],c=(e,t)=>e[0]*t[0]+e[1]*t[1];return[...this.obstacles,...this.movers].find(e=>{if(i[1]-K.halfHeight>e.start.y+e.height||i[1]+K.halfHeight<e.start.y)return!1;let t=[e.right.x,e.right.z],n=[e.tangent.x,e.tangent.z],r=[i[0]-e.start.x,i[2]-e.start.z];return[o,s,t,n].every(i=>Math.abs(c(r,i))<=K.halfWidth*Math.abs(c(o,i))+K.halfLength*Math.abs(c(s,i))+e.width/2*Math.abs(c(t,i))+e.length/2*Math.abs(c(n,i))+K.skin+1e-4)})}onWallImpact(e,t){let n=this.states[e.index];if(!n||!t||!Number.isFinite(t.time)||n.lastWallImpactTime===t.time)return!1;n.lastWallImpactTime=t.time;let r=this.overlappingObstacle(e,!0)||this.overlappingObstacle(e);return r?e.getForwardSpeed()>=Y.tumbleObstacleSpeed?this.beginTumble(e,`obstacle`):(this.bounceFromObstacle(e,r),!1):!1}bounceFromObstacle(e,t){let n=this.states[e.index];if(!n||n.finished||n.tumbleRemaining>0||n.bounceCooldown>0||n.airborne||!(e.getForwardSpeed()>.25||(e.motion?.speed??0)>.5))return!1;let r=e.getPosition(),i=r[0]-t.start.x,a=r[2]-t.start.z,o=Math.hypot(i,a);if(o<1e-4){let t=e.getYaw?.()??0;i=Math.sin(t),a=Math.cos(t),o=1}let s=t.right?.x??0,c=t.right?.z??0,l=i*s+a*c,u=Math.abs(l)>.02?Math.sign(l):(t.offset??0)>0?-1:1,d=s*u*.9+i/o*.45,f=c*u*.9+a/o*.45,p=Math.hypot(d,f)||1;return n.pushX=d/p,n.pushZ=f/p,n.pushRemaining=Y.obstaclePush,n.bounceCooldown=Y.obstacleBounceCooldown,e.motion&&(e.motion.speed*=Y.obstacleBounceSpeed),this.stats.obstacleBounces++,this.events.push({type:`obstacle-bounce`,vehicleIndex:e.index}),!0}applyPush(e,t){if(t.pushRemaining<=0)return;let n=Math.min(t.pushRemaining,Y.obstaclePushStep);t.pushRemaining-=n,t.pushRemaining<1e-9&&(t.pushRemaining=0),e.applyContactCorrection?.([t.pushX*n,0,t.pushZ*n])}onContact(e,t,n){let r=e.getVelocity(),i=t.getVelocity();Math.hypot(r[0]-i[0],r[2]-i[2]),Math.max(e.getHorizontalSpeed(),t.getHorizontalSpeed())}dispose(){if(!this.disposed){this.disposed=!0,this.root.removeFromParent(),this.body&&this.world.removeRigidBody(this.body);for(let e of this.movers??[])e.rigid&&this.world.removeRigidBody(e.rigid);this.geometries.forEach(e=>e.dispose()),this.materials.forEach(e=>{e.map?.dispose?.(),e.dispose()}),(this.textures??[]).forEach(e=>e.dispose())}}},Gl=8,Kl={soft:0,star:1,bean:2,square:3},ql=Math.PI*2;function Jl(){let e=document.createElement(`canvas`);e.width=256,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),n=t.createRadialGradient(96,32,0,96,32,30),n.addColorStop(0,`rgba(255,255,255,.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(64,0,64,64),t.beginPath();for(let e=0;e<10;e+=1){let n=e%2==0?27:11,r=-Math.PI/2+e*Math.PI/5;t.lineTo(96+Math.cos(r)*n,32+Math.sin(r)*n)}t.closePath(),t.fillStyle=`#fff`,t.fill(),t.save(),t.translate(160,32),t.rotate(-.6),t.beginPath(),t.ellipse(0,0,17,25,0,0,ql),t.fillStyle=`#fff`,t.fill(),t.beginPath(),t.moveTo(0,-22),t.bezierCurveTo(-9,-8,9,8,0,22),t.strokeStyle=`rgba(0,0,0,.85)`,t.lineWidth=4,t.stroke(),t.restore(),t.fillStyle=`#fff`,t.fillRect(206,14,36,36);let r=new gt(e);return r.colorSpace=y,r.minFilter=ht,r.generateMipmaps=!1,r}var Yl=`
attribute float aSize; attribute float aShape; attribute float aRot; attribute float aMix; attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor; varying float vShape; varying float vRot; varying float vMix;
void main() {
  vMix = aMix; vColor = aColor; vShape = aShape; vRot = aRot;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aColor.a <= 0.002 ? 0.0 : clamp(aSize * uScale / max(0.05, -mv.z), 1.0, 220.0);
}`,Xl=`
uniform sampler2D uMap;
varying vec4 vColor; varying float vShape; varying float vRot; varying float vMix;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float c = cos(vRot), s = sin(vRot);
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + 0.5;
  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) discard;
  vec4 t = texture2D(uMap, vec2((vShape + p.x) * 0.25, 1.0 - p.y));
  // mix=1 は純粋な加算（光）、mix=0 は通常のアルファ合成（土煙・破片）。明るい街でも見えるよう中間も使う。
  float a = vColor.a * t.a;
  gl_FragColor = vec4(vColor.rgb * t.rgb * a, a * (1.0 - vMix));
}`,X=(e,t)=>e+Math.random()*(t-e),Zl=.09,Ql=class{constructor(e){this.scene=e,this.camera=null,this.viewHeight=720,this.pos=new Float32Array(2400),this.vel=new Float32Array(2400),this.life=new Float32Array(800),this.maxLife=new Float32Array(800).fill(1),this.size0=new Float32Array(800),this.size1=new Float32Array(800),this.gravity=new Float32Array(800),this.drag=new Float32Array(800),this.spin=new Float32Array(800),this.base=new Float32Array(3200),this.aPos=new Et(this.pos,3).setUsage(M),this.aColor=new Et(new Float32Array(3200),4).setUsage(M),this.aSize=new Et(new Float32Array(800),1).setUsage(M),this.aShape=new Et(new Float32Array(800),1),this.aRot=new Et(new Float32Array(800),1).setUsage(M),this.aMix=new Et(new Float32Array(800),1);let t=new V;t.setAttribute(`position`,this.aPos),t.setAttribute(`aColor`,this.aColor),t.setAttribute(`aSize`,this.aSize),t.setAttribute(`aShape`,this.aShape),t.setAttribute(`aRot`,this.aRot),t.setAttribute(`aMix`,this.aMix),this.uniforms={uMap:{value:Jl()},uScale:{value:600}},this.material=new me({uniforms:this.uniforms,vertexShader:Yl,fragmentShader:Xl,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,toneMapped:!1}),this.points=new b(t,this.material),this.points.name=`D37 particles`,this.points.frustumCulled=!1,this.points.renderOrder=20,e.add(this.points),this.cursor=0,this.alive=0,this.ringGeometry=new i(.82,1,40).rotateX(-Math.PI/2),this.rings=[];for(let t=0;t<Gl;t+=1){let t=new L(this.ringGeometry,new jt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,blending:2,side:2,toneMapped:!1}));t.visible=!1,t.frustumCulled=!1,t.renderOrder=21,e.add(t),this.rings.push({mesh:t,life:0,maxLife:1,r0:.1,r1:1})}this.followers=[],this.accum=new Map,this.shakeAmp=0,this.shakeLeft=0,this.shakeTime=0,this.shakeVec=new U,this.tmp=new U}get activeCount(){return this.alive}setCamera(e,t){this.camera=e,t&&(this.viewHeight=t),this.uniforms.uScale.value=this.viewHeight/(2*Math.tan(e.fov*Math.PI/360))}near(e,t=!1){if(t)return!0;if(!this.camera)return!1;let n=this.camera.position;return Math.hypot(e[0]-n.x,e[1]-n.y,e[2]-n.z)<=8}emit(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=.65){let f=this.cursor;this.cursor=(this.cursor+1)%800,this.life[f]<=0&&(this.alive+=1),this.life[f]=r,this.maxLife[f]=r,this.pos[f*3]=t[0],this.pos[f*3+1]=t[1],this.pos[f*3+2]=t[2],this.vel[f*3]=n[0],this.vel[f*3+1]=n[1],this.vel[f*3+2]=n[2],this.size0[f]=i,this.size1[f]=a,this.gravity[f]=c,this.drag[f]=l,this.spin[f]=u,this.base[f*4]=o[0],this.base[f*4+1]=o[1],this.base[f*4+2]=o[2],this.base[f*4+3]=s,this.aShape.array[f]=Kl[e]??0,this.aShape.needsUpdate=!0,this.aRot.array[f]=Math.random()*ql,this.aMix.array[f]=d,this.aMix.needsUpdate=!0}ring(e,t,n,r,i,a=.9){let o=this.rings.find(e=>e.life<=0)??this.rings[0];o.life=r,o.maxLife=r,o.r0=t,o.r1=n,o.opacity=a,o.mesh.position.set(e[0],e[1],e[2]),o.mesh.material.color.setRGB(i[0],i[1],i[2]),o.mesh.visible=!0,o.mesh.scale.setScalar(t),o.mesh.material.opacity=a}shake(e=.04,t=.15){this.shakeAmp=e,this.shakeLeft=t,this.shakeDur=t}jumpDust(e,t){let n=[e[0],e[1]-Zl+.02,e[2]];for(let e=0;e<14;e+=1){let e=X(0,ql),t=X(.15,.5);this.emit(`soft`,n,[Math.cos(e)*t,X(.05,.25),Math.sin(e)*t],X(.4,.7),.05,.16,[.8,.7,.55],.6,-.1,2.2,0,.05)}}starTrail(e,t,n){let r=this.#e(e,26,n);for(let e=0;e<r;e+=1)this.emit(`star`,[t[0]+X(-.04,.04),t[1]+X(-.03,.05),t[2]+X(-.04,.04)],[X(-.1,.1),X(0,.15),X(-.1,.1)],X(.35,.6),.075,.02,[1,X(.8,.95),.4],.95,0,1,X(-6,6))}trickSparks(e){this.followers.push({kind:`spin`,t:0,dur:.5,getPos:e,acc:0})}landing(e,t){let n=[e[0],e[1]-Zl+.02,e[2]],r=t?[1,.82,.3]:[.82,.72,.57],i=t?26:20;for(let e=0;e<i;e+=1){let a=e/i*ql+X(-.1,.1),o=X(.5,.9);this.emit(t&&e%2?`star`:`soft`,n,[Math.cos(a)*o,X(.04,.18),Math.sin(a)*o],X(.35,.65),.07,t?.04:.2,r,t?.95:.7,0,2.4,0,t?.6:.05)}t&&this.ring([n[0],n[1]+.01,n[2]],.08,.7,.45,[1,.8,.25],.9)}wallSparks(e,t,n=1){let r=Math.round(10+14*Math.min(1,n)),i=t?.[0]??0,a=t?.[2]??0,o=[e[0]-i*.1,e[1]-Zl+.07,e[2]-a*.1];for(let e=0;e<r;e+=1){let e=X(.6,1.8);this.emit(`soft`,o,[i*e+X(-.6,.6),X(.2,1.1),a*e+X(-.6,.6)],X(.2,.45),.04,.012,[1,X(.7,.95),.35],1,-3.2,.8)}}tumbleStars(e){this.followers.push({kind:`stars`,t:0,dur:1,getPos:e,acc:0})}debris(e){let t=[[1,.35,.25],[1,.85,.3],[.95,.95,.85],[.5,.9,.45],[1,.6,.2],[.9,.5,.65]];for(let n=0;n<22;n+=1){let r=X(0,ql),i=X(.5,1.5);this.emit(n%3?`square`:`soft`,[e[0],e[1]-Zl+.1,e[2]],[Math.cos(r)*i,X(.9,2),Math.sin(r)*i],X(.5,.9),.045,.03,t[n%t.length],1,-5.5,.3,X(-8,8),.1)}}coffee(e){let t=[e[0],e[1]+.02,e[2]];for(let e=0;e<18;e+=1){let e=X(0,ql),n=X(.5,1.4);this.emit(`bean`,t,[Math.cos(e)*n,X(.8,1.9),Math.sin(e)*n],X(.7,1.1),.075,.05,[1,.62,.3],1,-4.2,.4,X(-9,9))}for(let e=0;e<14;e+=1){let e=X(0,ql),n=X(.3,.9);this.emit(`star`,t,[Math.cos(e)*n,X(.3,1.1),Math.sin(e)*n],X(.5,.9),.08,.02,[1,.88,.45],1,-1.2,.8,X(-4,4))}this.emit(`soft`,t,[0,.1,0],.5,.25,.9,[1,.75,.35],.6),this.ring([e[0],e[1]-Zl+.05,e[2]],.08,1,.5,[1,.72,.3],.95),this.ring([e[0],e[1]-Zl+.1,e[2]],.05,.65,.35,[1,.95,.7],.8)}boostTrail(e,t,n,r,i){let a=-Math.sin(n),o=-Math.cos(n),s=[t[0]-a*.13,t[1]-Zl+.075,t[2]-o*.13],c=this.#e(e+`:f`,90,i);for(let e=0;e<c;e+=1){let e=Math.random();this.emit(`soft`,[s[0]+X(-.025,.025),s[1]+X(-.015,.02),s[2]+X(-.025,.025)],[-a*(.7+e)+X(-.12,.12),X(-.02,.15),-o*(.7+e)+X(-.12,.12)],X(.22,.4),.2,.06,e<.5?[1,.5,.1]:[1,.85,.3],1,0,2,0,.9)}let l=this.#e(e+`:s`,26,i);for(let e=0;e<l;e+=1)this.emit(`star`,s,[-a*X(.6,1.6)+X(-.5,.5),X(.1,.8),-o*X(.6,1.6)+X(-.5,.5)],X(.3,.55),.045,.012,[1,.9,.5],1,-2.6,.6,X(-8,8))}confetti(){this.followers.push({kind:`confetti`,t:0,dur:1.4,getPos:null,acc:0})}#e(e,t,n){let r=(this.accum.get(e)??0)+t*n,i=Math.floor(r);return this.accum.set(e,r-i),i}update(e){if(e<=0)return;for(let t of this.followers){t.t+=e;let n=t.getPos?.();if(t.kind===`stars`&&n){let r=this.#e(`tumble`+t.t.toFixed(0)+t.dur+(t.id??=Math.random()),80,e);for(let e=0;e<r;e+=1){let i=t.t*11+e*ql/Math.max(1,r);this.emit(`star`,[n[0]+Math.cos(i)*.12,n[1]+.2+Math.sin(t.t*5)*.015,n[2]+Math.sin(i)*.12],[0,0,0],.26,.085,.045,[1,.88,.3],1,0,0,6)}}else if(t.kind===`spin`&&n)for(let e=0;e<3;e+=1){let r=t.t*20+e*ql/3,i=.04+.2*(t.t/t.dur);this.emit(`star`,[n[0]+Math.cos(r)*.14,n[1]+i,n[2]+Math.sin(r)*.14],[-Math.sin(r)*.5,.15,Math.cos(r)*.5],.28,.07,.015,e%2?[1,.95,.5]:[.6,.9,1],1,0,1.2,8)}else if(t.kind===`confetti`&&this.camera){let t=this.camera,n=this.tmp.set(0,0,-1).applyQuaternion(t.quaternion),r=new U(1,0,0).applyQuaternion(t.quaternion),i=this.#e(`confetti`,110,e),a=[[1,.35,.3],[1,.85,.3],[.4,.9,.7],[.5,.7,1],[1,.6,.85]];for(let e=0;e<i;e+=1){let i=X(.7,1.8),o=X(-.9,.9)*i*.6;this.emit(e%4==0?`star`:`square`,[t.position.x+n.x*i+r.x*o,t.position.y+X(.35,.7),t.position.z+n.z*i+r.z*o],[X(-.2,.2),X(-.1,.3),X(-.2,.2)],X(1.6,2.6),.04,.035,a[e%a.length],1,-.55,.5,X(-5,5))}}}this.followers=this.followers.filter(e=>e.t<e.dur);let t=0,n=this.aColor.array,r=this.aSize.array,i=this.aRot.array;for(let a=0;a<800;a+=1){if(this.life[a]<=0){n[a*4+3]!==0&&(n[a*4+3]=0);continue}if(this.life[a]-=e,this.life[a]<=0){n[a*4+3]=0;continue}t+=1;let o=1-this.life[a]/this.maxLife[a],s=Math.exp(-this.drag[a]*e);this.vel[a*3]*=s,this.vel[a*3+2]*=s,this.vel[a*3+1]=this.vel[a*3+1]*s+this.gravity[a]*e,this.pos[a*3]+=this.vel[a*3]*e,this.pos[a*3+1]+=this.vel[a*3+1]*e,this.pos[a*3+2]+=this.vel[a*3+2]*e,i[a]+=this.spin[a]*e,r[a]=this.size0[a]+(this.size1[a]-this.size0[a])*o;let c=o<.15?o/.15:1-(o-.15)/.85;n[a*4]=this.base[a*4],n[a*4+1]=this.base[a*4+1],n[a*4+2]=this.base[a*4+2],n[a*4+3]=this.base[a*4+3]*Math.max(1e-4,c)}this.alive=t,this.aPos.needsUpdate=!0,this.aColor.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aRot.needsUpdate=!0;for(let t of this.rings){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.mesh.visible=!1;continue}let n=1-t.life/t.maxLife,r=1-(1-n)*(1-n);t.mesh.scale.setScalar(t.r0+(t.r1-t.r0)*r),t.mesh.material.opacity=t.opacity*(1-n)}this.shakeTime+=e,this.shakeLeft>0&&(this.shakeLeft=Math.max(0,this.shakeLeft-e))}shakeOffset(e){if(this.shakeLeft<=0)return this.shakeVec.set(0,0,0);let t=this.shakeAmp*(this.shakeLeft/this.shakeDur);return this.shakeVec.set(Math.sin(this.shakeTime*95)*t,Math.cos(this.shakeTime*120)*t,0).applyQuaternion(e.quaternion),this.shakeVec}clear(){this.life.fill(0),this.alive=0,this.aColor.array.fill(0),this.aColor.needsUpdate=!0;for(let e of this.rings)e.life=0,e.mesh.visible=!1;this.followers=[],this.accum.clear(),this.shakeLeft=0,this.shakeVec.set(0,0,0)}dispose(){this.scene.remove(this.points),this.points.geometry.dispose(),this.material.dispose(),this.uniforms.uMap.value.dispose();for(let e of this.rings)this.scene.remove(e.mesh),e.mesh.material.dispose();this.ringGeometry.dispose()}},$l=document.querySelector(`#race-canvas`),eu=document.querySelector(`#ui-root`),Z=new Nl(eu),tu=new la;Z.setCredits([`音楽：魔王魂 / 効果音：効果音ラボ`]);var nu={countdown:`count`,pickup:`count`,select:`happy`,wall:`bump`,click:null};function ru(e){if(typeof tu.play==`function`){tu.play(e);return}let t=e in nu?nu[e]:e;t&&tu.cue?.(t)}function iu(e){tu.music?.(e)}var au=null,ou=new U,su=[],cu=()=>{Z.clearTransient(),au?.clear()};function lu(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}}function uu(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var du=lu(`bistro-d35-settings`,{}),fu={sensitivity:Math.max(.5,Math.min(1.5,Number(du.sensitivity)||1)),volume:Math.max(0,Math.min(1,Number(du.volume)||(du.volume===0?0:.6))),quality:du.quality===`low`?`low`:`standard`},pu=new URLSearchParams(location.search).get(`quality`)===`low`?`low`:fu.quality;fu.quality=pu,tu.setVolume(fu.volume);var mu,hu,gu,_u,vu,Q,$=`loading`,yu=`racing`,bu=`croissant`,xu=0,Su=null,Cu=null,wu=0,Tu=0,Eu=0,Du=0,Ou=0,ku=0,Au=lu(`bistro-d37-tutorial`,!1)===!0,ju=null,Mu=``,Nu={active:!1,t:0,dur:.8,fromPos:new U,fromQuat:new he},Pu={root:null,saved:[]},Fu=null,Iu=new Map;function Lu(){let e=pu===`low`?576e3:1296e3;return Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(e/Math.max(1,innerWidth*innerHeight)))}function Ru(){if(mu||(mu=new ta({canvas:$l,antialias:!0,alpha:!1,powerPreference:`high-performance`}),mu.setPixelRatio(Lu()),mu.setSize(window.innerWidth,window.innerHeight,!1),mu.outputColorSpace=y,mu.toneMapping=4,mu.toneMappingExposure=1.06,mu.shadowMap.enabled=pu===`standard`,mu.shadowMap.type=1),!hu){hu=new ne,hu.background=new I(13096150),gu=new tt(58,window.innerWidth/window.innerHeight,.02,650),gu.position.set(0,2.4,5);let e=new Ee(16773855,5982521,2.05);hu.add(e),_u=new ie(16773083,3),_u.position.set(-35,62,45),_u.castShadow=pu===`standard`,_u.shadow.mapSize.set(pu===`standard`?2048:512,pu===`standard`?2048:512),_u.shadow.camera.left=-45,_u.shadow.camera.right=45,_u.shadow.camera.top=45,_u.shadow.camera.bottom=-45,_u.shadow.camera.near=1,_u.shadow.camera.far=150,_u.shadow.camera.updateProjectionMatrix(),_u.shadow.bias=-12e-5,hu.add(_u.target),hu.add(_u),vu=new Pa(gu),au=new Ql(hu),au.setCamera(gu,mu.domElement.height)}window.addEventListener(`resize`,zu)}function zu(){mu&&gu&&(gu.aspect=window.innerWidth/window.innerHeight,gu.updateProjectionMatrix(),mu.setPixelRatio(Lu()),mu.setSize(window.innerWidth,window.innerHeight,!1),Mu=``)}function Bu(){let{right:e}=ua(Q.player.getYaw());return Q.vehicles.map((t,n)=>{let r=t.getPosition();return{id:Vu[n],x:-(r[0]*e.x+r[2]*e.z)}}).sort((e,t)=>e.x-t.x).map(e=>e.id)}var Vu=[`croissant`,`macaron`,`baguette`,`coffee`];function Hu(){return Z.order}function Uu(){Q&&Z.setSelectionOrder(Bu()),Z.showSelection({selected:bu,muted:tu.muted})}function Wu(){Z.showTitle({muted:tu.muted})}function Gu(){let e=Q.playerProgress.finishedAt,t=lu(`bistro-d35-best`,null),n=t;return e!==null&&(!t||e<t)&&(n=e,uu(`bistro-d35-best`,n)),{rank:Cd(),muted:tu.muted,best:n,newBest:e!==null&&!!t&&e<t,rows:Q.getRanks().map(e=>({index:e.index,isPlayer:e.index===Q.playerIndex,time:Q.progresses[e.index].finishedAt}))}}function Ku(){Z.showResults(Gu())}function qu(e,t){if(e===`sensitivity`&&(fu.sensitivity=Math.max(.5,Math.min(1.5,Number(t)||1))),e===`volume`&&(fu.volume=Math.max(0,Math.min(1,Number(t)||0)),tu.setVolume(fu.volume)),e===`quality`){pu=t===`low`?`low`:`standard`,fu.quality=pu,mu.shadowMap.enabled=pu===`standard`,_u.castShadow=pu===`standard`;for(let e of Q.cityMeshes)e.castShadow=pu===`standard`;mu.setPixelRatio(Lu()),mu.shadowMap.needsUpdate=!0}uu(`bistro-d35-settings`,fu)}function Ju(e=.8){gu&&(Nu.active=!0,Nu.t=0,Nu.dur=e,Nu.fromPos.copy(gu.position),Nu.fromQuat.copy(gu.quaternion))}function Yu(){cu(),Z.recoveryFade(!1,0),ld(null),cd.setRunning(!1),tu.setPaused(!0),document.pointerLockElement===$l&&document.exitPointerLock(),Q.resetRun(),Q.selectDriver(bu),vu.resetLook(),wu=0,Tu=performance.now()}function Xu(){Z.closeModalSilently(),Ju(.8),$=`select`,Yu(),Uu(),iu(`menu`)}function Zu(){Z.closeModalSilently(),Ju(.8),$=`title`,Yu(),Wu(),iu(`menu`)}function Qu(){$===`title`&&(cu(),ru(`click`),Ju(.8),vu.snap(),$=`select`,Uu(),Q.player.driver.select?.())}function $u(e){if(!Q||$!==`select`)return;let t=e!==bu;Q.selectDriver(e)&&(bu=e,ld(null),t&&Ju(.8),Z.updateSelection(e),Q.player.driver.select?.(),ru(`select`))}function ed(e){$u(jl(bu,Number(e)<0?-1:1,Hu()))}function td(){$===`select`&&Q&&(Au?nd():($=`tutorial`,Z.showTutorial({onDone:()=>{Au=!0,uu(`bistro-d37-tutorial`,!0),$=`select`,nd()},onCancel:()=>{$=`select`}})))}function nd(){Q&&(cu(),Z.closeModalSilently(),Z.recoveryFade(!1,0),ld(null),su.length=0,iu(`race`),ru(`click`),Q.resetRun(),Q.selectDriver(bu),vu.resetLook(),vu.snapBehind?.(Q.player,`countdown`),Nu.active=!1,xu=0,Fu=null,Iu.clear(),Su=`3`,Cu=null,cd.clear(),cd.setRunning(!1),cd.requestPointerLock(),$=`countdown`,tu.setPaused(!0),Z.showRace({mode:`countdown`,countdown:Su,muted:tu.muted}),ru(`countdown`),wu=0,Tu=performance.now())}function rd(e=``){($===`racing`||$===`countdown`)&&(Z.recoveryFade(!1,0),yu=$,Ou=performance.now(),$=`paused`,cd.setRunning(!1),cd.clear(),document.pointerLockElement===$l&&document.exitPointerLock(),tu.setPaused(!0),tu.stop(),Z.showRace({mode:`paused`,muted:tu.muted}),Dd(performance.now()),wu=0,Tu=performance.now())}function id(){if(!Q||$!==`paused`)return;cu(),Z.closeModalSilently();let e=yu===`countdown`?`countdown`:`racing`;cd.clear(),cd.requestPointerLock(),$=e,cd.setRunning(e===`racing`),tu.setPaused(e!==`racing`),Z.showRace({mode:e,countdown:e===`countdown`?Su:``,muted:tu.muted}),wu=0,Tu=performance.now()}function ad(){Q?nd():hd()}async function od(){try{await tu.toggle(),Z.setAudioLabel(tu.muted)}catch{Z.toast(`音を開始できません`)}}function sd(e){Z.hasModal?e===`Escape`&&Z.modalCancel():$===`racing`||$===`countdown`?rd(e):$===`paused`?performance.now()-Ou>350&&id():e===`Escape`&&$===`select`&&Zu()}var cd=new Cl($l,{onPause:e=>sd(e||`P`),onFocusLost:e=>rd(e),onLockLost:()=>rd(`pointer lock`),onUseItem:()=>{$===`racing`&&Q?.useItem()&&ru(`boost`)},onMessage:e=>{Z.toast(e)}});Object.assign(Z.actions,{selectDriver:$u,cycle:ed,toSelect:Qu,toTitle:Zu,start:td,retry:ad,resume:id,menu:Xu,toggleAudio:od,settingChange:qu,openSettings:()=>Z.showSettings(fu),modalOk:()=>Z.modalOk(),modalCancel:()=>Z.modalCancel(),tutorial:()=>{Z.closeModalSilently(),Z.showTutorial({})}}),window.addEventListener(`keydown`,e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;let t=e.target.closest?.(`input,select,textarea`);if(e.code===`Enter`||e.code===`NumpadEnter`){if(![`title`,`select`,`tutorial`,`paused`,`results`,`error`].includes($)&&!Z.hasModal||t||e.target.closest?.(`#ui-root button, #ui-root a`))return;let n=Z.primaryButton();n&&(e.preventDefault(),n.click())}else $===`select`&&!Z.hasModal&&!t&&(e.code===`ArrowLeft`||e.code===`KeyA`?ed(-1):(e.code===`ArrowRight`||e.code===`KeyD`)&&ed(1))}),eu.addEventListener(`click`,e=>{e.detail>0&&e.target.closest?.(`button`)?.blur()});function ld(e){if(Pu.root===e)return;for(let e of Pu.saved)e.material.emissive.copy(e.color),e.material.emissiveIntensity=e.intensity;if(Pu.saved=[],Pu.root=e,!e)return;let t=new Set;e.traverse(e=>{if(e.isMesh&&e.name!==`contact-shadow`)for(let n of[].concat(e.material))!n?.emissive||t.has(n)||n.transparent||n.emissive.getHex()!==0||(t.add(n),Pu.saved.push({material:n,color:n.emissive.clone(),intensity:n.emissiveIntensity}))})}function ud(e){if(!Pu.root)return;let t=.5+.5*Math.sin(e/1e3*Math.PI*2*1.5-Math.PI/2);for(let{material:e}of Pu.saved)e.emissive.set(16040274),e.emissiveIntensity=.25*t}var dd=new xe,fd=new Re,pd=0;function md(e){return $!==`select`||!Q||!gu||!e.target.classList?.contains(`screen`)?!1:(fd.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),dd.setFromCamera(fd,gu),dd.intersectObject(Q.player.root,!0).some(e=>e.object.isMesh&&e.object.name!==`contact-shadow`))}eu.addEventListener(`pointerdown`,e=>{md(e)&&Q.player.driver.poke?.()&&ru(`happy`)}),eu.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`||e.timeStamp-pd<50)return;pd=e.timeStamp;let t=md(e);eu.style.cursor=t?`pointer`:``,ld(t?Q.player.root:null)}),eu.addEventListener(`pointerleave`,()=>{eu.style.cursor=``,ld(null)});async function hd(){$=`loading`,cd.setRunning(!1),Z.showLoading(`読み込み中…`);try{Ru()}catch(e){$=`error`,Z.showError(`WebGLを使えません: ${e?.message||e}`);return}ju?.abort(),ju=new AbortController;try{let e=await Us({signal:ju.signal,onProgress:e=>{$===`loading`&&Z.showLoading(e)}}),t=new fn(mu),n=t.fromEquirectangular(e.environment);hu.environment=n.texture,hu.environmentIntensity=.65,e.environment.dispose(),t.dispose(),Q=await xl.create(e,hu,{shadowQuality:pu}),Q.actionSystem=new Wl({scene:hu,RAPIER:Q.player.RAPIER,world:Q.world,course:Q.course,vehicles:Q.vehicles}),vu.setCollisionProbe((e,t,n)=>{let r=Q.player.RAPIER;return Q.world.castRay(new r.Ray(e,t),n,!0,void 0,void 0,void 0,void 0,e=>e.parent()?.isFixed()===!0)?.timeOfImpact??1/0}),Q.selectDriver(bu),$=`title`,Wu(),iu(`menu`),Tu=performance.now()}catch(e){$=`error`;let t=e?.name===`AbortError`?`読み込みを中止しました`:e?.message||String(e);Z.showError(t)}}var gd={jump:`jump`,hop:`jump`,trick:`trick`,ring:`pickup`,pickup:`pickup`,bump:`bump`,tumble:`tumble`};function _d(e){let t=Q.vehicles[e.vehicleIndex]?.driver;if(!t?.react)return;let n=e.type===`landing`?e.quality===`nice`||e.quality===`ring`?`landing-nice`:null:gd[e.type];n&&t.react(n)}var vd=e=>Q.vehicles[e].getPosition(),yd=e=>()=>Q?Q.vehicles[e].getPosition():null;function bd(e){if(!au||!Q.vehicles[e.vehicleIndex])return;let t=e.vehicleIndex===Q.playerIndex,n=Q.vehicles[e.vehicleIndex],r=n.getPosition();if(au.near(r,t))switch(e.type){case`jump`:case`hop`:au.jumpDust(r,n.getYaw());break;case`trick`:au.trickSparks(yd(e.vehicleIndex));break;case`landing`:au.landing(r,e.quality===`nice`||e.quality===`ring`||e.boostSeconds>0);break;case`bump`:au.jumpDust(r,n.getYaw());break;case`tumble`:au.tumbleStars(yd(e.vehicleIndex)),e.cause===`obstacle`&&au.debris(r);break;case`obstacle`:case`obstacle-bounce`:au.debris(r);break;case`finish`:case`player-finish`:t&&au.confetti()}}function xd(e){for(let t of e){_d(t),bd(t);let e=t.vehicleIndex===Q.playerIndex;if(t.type===`player-finish`)Cu=performance.now(),Z.toast(`ゴール！`,4e3),ru(`finish`);else if(t.type===`recover`)e&&Z.recoveryFade(t.stage===`out`,t.duration);else if(t.type===`pickup`)au&&au.coffee(vd(t.vehicleIndex)),Z.pulseItem(),Z.edgeFlash(),Z.pop(`COFFEE GET!`,900),ru(`pickup`);else if(e){if((t.type===`jump`||t.type===`hop`)&&(Z.pop(`JUMP!`),ru(`jump`)),t.type===`trick`&&(Z.pop(`TRICK!`),ru(`trick`)),t.type===`ring`&&ru(`boost`),t.type===`landing`){let e=t.quality===`nice`||t.boostSeconds>0;e&&Z.pop(`NICE LANDING +BOOST`),ru(e?`nice`:`land`)}t.type===`tumble`&&(Z.pop(`くるりん！`),ru(`tumble`)),t.type===`bump`&&ru(`bump`)}}}function Sd(e){au&&Q&&Q.vehicles.forEach((t,n)=>{let r=t.getPosition(),i=n===Q.playerIndex,a=Q.actionSystem?.getState(n),o=t.lastWallImpact;o&&Number.isFinite(o.time)&&o.time!==su[n]&&(su[n]=o.time,au.near(r,i)&&(au.wallSparks(r,o.normal,o.speedInto/3),i&&(au.shake(.04,.15),o.speedInto>.5&&ru(`wall`)))),au.near(r,i)&&((t.boostActive||i&&Q.item.active||a?.boostRemaining>0)&&au.boostTrail(`b`+n,r,t.getYaw(),t.getHorizontalSpeed?.()??0,e),a?.airborne&&!a.bumpFlight&&au.starTrail(`s`+n,[r[0],r[1]+(a.height||0),r[2]],e))})}function Cd(){return Q?Q.getRanks().findIndex(e=>e.index===Q.playerIndex)+1:1}function wd(e){let t=Q.getRanks(),n=Q.playerIndex,r=t.findIndex(e=>e.index===n)+1;if(t.forEach((e,t)=>{Q.progresses[e.index].finishedAt!==null&&Q.vehicles[e.index].driver.setFinishRank?.(t+1)}),Q.vehicles.forEach((e,t)=>{(e.boostActive||t===n&&Q.item.active||Q.actionSystem?.getState(t)?.boostRemaining>0)&&e.driver.setBoost?.(!0)}),Q.playerProgress.finishedAt!==null)Fu=null;else{if(Fu!==null&&r!==Fu){let n=r<Fu,i=n?t[r]:t[r-2];i&&e-(Iu.get(i.index)??-1e9)>2e3&&(Iu.set(i.index,e),Q.player.driver.react?.(n?`overtake`:`overtaken`),Q.vehicles[i.index].driver.react?.(n?`overtaken`:`overtake`))}Fu=r}}var Td=[`3`,`2`,`1`,`GO!`];function Ed(e){xu+=e;let t=Td[Math.min(3,Math.floor(xu/.8))];t!==Su&&(Su=t,Z.setCountdown(t),t===`GO!`?($=`racing`,cd.setRunning(!0),tu.setPaused(!1),ru(`go`),setTimeout(()=>{$===`racing`&&Z.removeCountdown()},800)):ru(`countdown`))}function Dd(e){if(!Q||![`racing`,`countdown`,`paused`].includes($))return;let t=Cd(),n=Q.playerProgress;Z.updateHud({place:t,lap:n.completedLaps+1,laps:Q.course.laps,elapsed:n.elapsed,speed:Q.player.speedMps,course:Q.course.name||`Bistro`,item:Q.item,progress:n,player:Q.player,courseData:Q.course,finish:n.finishedAt!==null}),Z.updateAction(Q.actionSystem?.getState(Q.playerIndex),Q.player.boostActive),e-Eu>200&&(Z.drawMinimap(Q.course,Q.vehicles,Q.playerIndex),Eu=e)}function Od(){cu(),iu(`menu`),Ju(.8),$=`results`,cd.setRunning(!1),tu.setPaused(!0),tu.stop(),Q.player.driver.finish?.(Cd()),Ku(),document.pointerLockElement===$l&&document.exitPointerLock(),wu=0}function kd(e){if(!Q||$!==`racing`||Q.playerProgress.finishedAt===null)return;let t=Cu!==null&&e-Cu>=2e4;(Q.allFinished()||t)&&Od()}function Ad(e){ku+=e;let t=Q.vehicles.map(e=>e.getPosition()),n=t.reduce((e,t)=>e+t[0],0)/t.length,r=t.reduce((e,t)=>e+t[1],0)/t.length,i=t.reduce((e,t)=>e+t[2],0)/t.length,{forward:a,right:o}=ua(Q.player.getYaw()),s=Math.sin(ku/14*Math.PI*2),c=1.15+.15*Math.sin(ku/9*Math.PI*2),l=.28*s;gu.position.set(n+a.x*c+o.x*l,r+.3,i+a.z*c+o.z*l),gu.up.set(0,1,0),gu.lookAt(n-o.x*l*.4,r+.07,i-o.z*l*.4),Math.abs(gu.fov-62)>.01&&(gu.fov=62,gu.updateProjectionMatrix())}function jd(e){requestAnimationFrame(jd),gu&&ou.lengthSq()>0&&(gu.position.sub(ou),ou.set(0,0,0));let t=Tu>0?(e-Tu)/1e3:0;Tu=e;let n=Math.min(Math.max(t,0),.1);if(!document.hidden&&Q&&($===`title`||$===`select`||$===`tutorial`||$===`countdown`||$===`racing`)){wu=Math.min(wu+n,.1);let t=0;for(;wu>=1/60&&t<5;){let e=$,n=Q.fixedStep(1/60,{phase:e===`title`||e===`tutorial`?`select`:e,playerControls:e===`racing`?cd.controls():{throttle:0,brake:0,steer:0},playerAction:e===`racing`&&cd.consumeAction(),playerActionHeld:e===`racing`&&cd.isActionHeld()});wu-=1/60,t+=1,e===`racing`&&xd(n),e===`racing`&&cd.consumeReset()&&Q.respawnPlayer()}$===`countdown`&&Ed(n),$===`racing`&&wd(e),$===`racing`&&Sd(n),$===`racing`&&kd(e),($===`racing`||$===`countdown`)&&Dd(e),$===`racing`&&e-Du>90&&(tu.setEngine(Q.player.speedMps,Q.item.active),Du=e)}else wu=0,Q&&$===`results`&&!document.hidden&&Q.player.visual.update(n,{steer:0,speed:0,boost:!1,enabled:!0});if(Q&&vu){let e=$===`results`&&innerWidth/innerHeight>1.3,t=`${e}:${innerWidth}:${innerHeight}`;if(t!==Mu&&(e?gu.setViewOffset(innerWidth,innerHeight,-innerWidth*.24,0,innerWidth,innerHeight):gu.clearViewOffset(),Mu=t),$===`title`)Ad(n);else{let e=$===`racing`||$===`paused`&&yu===`racing`?`race`:$===`countdown`||$===`paused`&&yu===`countdown`?`countdown`:`front`,t=$===`racing`?cd.consumeLook():{x:0,y:0};vu.update(Q.player,{mode:e,lookDelta:{x:t.x*fu.sensitivity,y:t.y*fu.sensitivity},dt:n})}if(Nu.active){Nu.t+=n;let e=Math.min(1,Nu.t/Nu.dur),t=e*e*(3-2*e),r=gu.position.clone(),i=gu.quaternion.clone();gu.position.lerpVectors(Nu.fromPos,r,t),gu.quaternion.slerpQuaternions(Nu.fromQuat,i,t),e>=1&&(Nu.active=!1)}}if($!==`select`&&ld(null),ud(e),Q&&_u){let e=Q.player.root.position;_u.target.position.set(e.x,e.y,e.z),_u.position.set(e.x-35,e.y+62,e.z+45)}au&&gu&&mu&&(au.setCamera(gu,mu.domElement.height),au.update($===`paused`||document.hidden?0:n),ou.copy(au.shakeOffset(gu)),gu.position.add(ou)),mu&&hu&&gu&&mu.render(hu,gu)}requestAnimationFrame(e=>{Tu=e,jd(e)}),hd();