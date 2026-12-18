(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const sf={appTitle:"Süleymaniye Camii Avlusu — İnteraktif 3B Kültürel Miras",appSubtitle:"Tarihî Mimari ve Dijital Miras Bilgilendirme Platformu",institutionTag:"İTÜ Geomatik Mühendisliği • Ziyaretçi Sürümü",navModeOrbit:"Model İnceleme",navModeWalk:"Sanal Gezi",walkReturnStart:"Başlangıca Dön",walkExitToOrbit:"Model İncelemeye Dön",walkEnterPointerLock:"Fare Kilidiyle Bakış",walkGuideTitle:"Sanal Gezi Kontrolleri",walkTourStopsTitle:"Hazır Avlu Gezi Noktaları (7)",walkTourStopsHint:"Hazır avlu sanal gezi noktaları",walkTeleportHint:"Güvenli ışınlanma için plana tıkla",badgeActiveStage:"Aktif",modeHistorical:"Tarihî Görselleştirme",modeScientific:"Yalnızca Yapı Elemanları",modeHistoricalDesc:"Tarihî dokular ve açılıp kapatılabilir dekoratif süsleme katmanları",modeScientificDesc:"Dekoratif süsleme katmanları gizlenerek yalnızca ana yapı elemanları görüntülenir",fullscreen:"Tam Ekran",exitFullscreen:"Tam Ekrandan Çık",toggleLeftPanel:"Sol Panel",toggleRightPanel:"Bilgi Paneli",resetView:"Görünümü Sıfırla",tabLayers:"Katmanlar",tabTree:"Eleman Ağacı",tabOverlays:"Dekoratif (59)",searchPlaceholder:"Eleman adı, kanat veya malzeme ara...",searchResultsCount:"eleman eşleşti",searchNoResults:"Arama ölçütüne uyan mimari eleman bulunamadı.",filterAllClasses:"Tüm Mimari Sınıflar",sectionVisualizationMode:"Görselleştirme ve Bilimsel Şeffaflık Modu",sectionCameraPresets:"Hazır Mimari Kamera Konumları",sectionArchitecturalCategories:"Mimari Eleman Kategorileri (332)",sectionOverlayMaster:"Tarihî Dekorasyon Katmanı (59 Düğüm)",showAllCategories:"Tümünü Aç",hideAllCategories:"Tümünü Gizle",overlaysMasterLabel:"Tüm Dekoratif Overlay Düğümleri",overlaysMasterHint:"İznik çinileri, kitabeler, şadırvan yıldız şebekeleri, kornişler ve şemse madalyonları",overlaysAllOn:"59/59 Aç",overlaysAllOff:"0/59 Kapat",cat_columns:"Devşirme Sütunlar",cat_domes:"Revak Kubbeleri",cat_transitions:"Pandantif ve Geçişler",cat_arches:"Almaşık Kemerler",cat_spandrels:"Kemer Alınlıkları",cat_walls:"Avlu ve Cephe Duvarları",cat_windows:"Pencereler ve Parmaklıklar",cat_doors:"Kapılar",cat_portals:"Taçkapı ve Giriş Blokları",cat_floors:"Zemin, Revak ve Geçişler",cat_roofs:"Revak Çatıları",cat_finials:"Kubbe Alemleri",cat_tierods:"Gergi Demirleri",cat_fountain:"Merkez Şadırvan",cat_other:"Diğer Elemanlar",camGroupOverview:"Genel",camGroupFacades:"Dört Cephe",camGroupEyelevel:"İnsan Göz Hizası",camGroupDetails:"Mimari Detay",cam_top:"Kuşbakışı Plan",cam_diag_ne:"KD Diyagonal",cam_diag_sw:"GB Diyagonal",cam_facade_north:"Kuzey (Son Cemaat)",cam_facade_south:"Güney (Dış Giriş / Porfir)",cam_facade_west:"Batı Revak Cephesi",cam_facade_east:"Doğu Revak Cephesi",cam_eye_porphyry:"Porfir Sütunlardan Avlu Aksı",cam_eye_portico:"KB Revak Koridoru",cam_detail_mainportal:"Ana Taçkapı (Son Cemaat)",cam_detail_fountain:"Merkez Şadırvan",cam_detail_dome05:"Dome_05 Kalem İşi Kubbe",cam_detail_c08_pilot:"C08 Sütunu (Yakın Plan)",inspectorTitle:"Mimari ve Tarihî Bilgi Paneli",inspectorEmptyTitle:"Mimari Eleman Seçilmedi",inspectorEmptyBody:"3B sahne üzerinden herhangi bir sütun, kubbe, kemer, pandantif, şadırvan veya süsleme katmanına tıklayarak tarihî, mimari ve malzeme bilgilerini inceleyebilirsiniz.",inspectorTypePhysical:"Mimari Yapı Elemanı",inspectorTypeOverlay:"Tarihî Süsleme Katmanı",actionFocus:"Odaklan",actionIsolate:"İzole Et",actionExitIsolate:"İzolasyonu Kaldır",actionClearSelection:"Seçimi Temizle",fieldIfcClass:"Mimari Sınıf",fieldCategory:"Mimari Kategori",fieldWing:"Avlu Bölgesi",fieldEvidenceCategory:"Kanıt Kategorisi",fieldMaterials:"Atanan PBR Malzeme",fieldMaterialNote:"Malzeme / Gözlem Notu",sectionAttributionAndEvidence:"Kaynakça, Lisans ve Kanıt Sınıflandırması",sectionUnverifiedOmissions:"Doğrulanmadığı İçin Hariç Tutulan Öğeler",noAttributions:"Bu eleman için kayıtlı fotoğraf kaynakçası bulunmamaktadır.",openWikimediaSource:"Wikimedia Commons Kaynağını Aç",evMeasured:"Mimari Model",evDerived:"Tarihî / Mimari Katman",evPhotoReferenced:"Fotoğraf Referanslı Görünüm",evInterpretive:"Yorumlayıcı Rekonstrüksiyon",evUnverified:"Doğrulanmamış",minimapTitle:"Avlu Planı ve Kamera Yönü",minimapNorthNote:"Son Cemaat (Kuzey-Doğu Aksı)",loadingTitle:"Süleymaniye Camii Avlusu 3B Görselleştirmesi Yükleniyor",loadingSemantic:"Mimari ve tarihî miras verileri yükleniyor...",loadingGlb:"Optimize edilmiş 3B avlu modeli (17,7 MB) aktarılıyor...",loadingParsing:"3B sahne, dokular ve sanal gezi hazırlanıyor...",loadingFailed:"Model yüklenirken bir hata oluştu.",retryLoad:"Yeniden Dene"},$d={tr:sf};let Wd="tr";function J(r,e){return $d[Wd][r]}function cr(r){const e=`cat_${r}`;return $d[Wd][e]??r}function Cr(r){const e=r.toLowerCase();return e.includes("derived")?J("evDerived"):e.includes("measured")?J("evMeasured"):e.includes("photo")?J("evPhotoReferenced"):e.includes("interpretive")?J("evInterpretive"):e.includes("unverified")?J("evUnverified"):r}class rf{index=null;columnsHeritage=null;columnById=new Map;subById=new Map;domesHeritage=null;domeInvById=new Map;pilotDomeById=new Map;domeSubById=new Map;linkedDomePhysById=new Map;archesPendentivesHeritage=null;pilotArchPendById=new Map;archPendSubById=new Map;tierodHeritageById=new Map;byPubId=new Map;overlayByName=new Map;byCategory=new Map;uniqueClasses=[];async load(e="./data/visitor_index.json"){const t=await fetch(e);if(!t.ok)throw new Error(`Ziyaretçi veri indeksi yüklenemedi (HTTP ${t.status})`);const n=await t.json();this.index=n,this.byPubId.clear(),this.overlayByName.clear(),this.byCategory.clear();const i=new Set;for(const s of n.elements){this.byPubId.set(s.pub_id,s),i.add(s.ifc_class);const a=this.byCategory.get(s.category)??[];a.push(s),this.byCategory.set(s.category,a)}this.uniqueClasses=Array.from(i).sort();for(const s of n.overlays)this.overlayByName.set(s.name,s);return n}async loadCourtyardColumnsHeritage(e="./data/visitor_columns.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.columnsHeritage=n,this.columnById.clear(),this.subById.clear();for(const i of Object.values(n.columns_by_id)){this.columnById.set(i.pub_id,i);for(const s of i.subcomponents)this.subById.set(s.semantic_id,s)}return n}catch{return null}}getColumnsHeritage(){return this.columnsHeritage}getColumnHeritageById(e){return this.columnById.get(e)}getColumnSubcomponentById(e){return this.subById.get(e)}async loadCourtyardDomesHeritage(e="./data/visitor_domes.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.domesHeritage=n,this.domeInvById.clear(),this.pilotDomeById.clear(),this.domeSubById.clear(),this.linkedDomePhysById.clear();for(const i of n.inventory_28_domes)this.domeInvById.set(i.pub_id,i);for(const i of Object.values(n.pilot_domes_by_id)){this.pilotDomeById.set(i.pub_id,i);for(const s of i.subcomponents)this.domeSubById.set(s.semantic_id,s)}for(const i of Object.values(n.linked_physical_by_id))this.linkedDomePhysById.set(i.pub_id,i);return n}catch{return null}}getDomesHeritage(){return this.domesHeritage}getDomeInventoryById(e){return this.domeInvById.get(e)}getPilotDomeById(e){return this.pilotDomeById.get(e)}getDomeSubcomponentById(e){return this.domeSubById.get(e)}getDomeLinkedPhysicalById(e){return this.linkedDomePhysById.get(e)}async loadCourtyardArchesPendentivesHeritage(e="./data/visitor_arches_pendentives.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.archesPendentivesHeritage=n,this.pilotArchPendById.clear(),this.archPendSubById.clear(),this.tierodHeritageById.clear();for(const i of Object.values(n.elements_by_id)){this.pilotArchPendById.set(i.pub_id,i);for(const s of i.subcomponents)this.archPendSubById.set(s.semantic_id,s)}for(const i of Object.values(n.tierods_by_id))this.tierodHeritageById.set(i.pub_id,i);return n}catch{return null}}getArchesPendentivesHeritage(){return this.archesPendentivesHeritage}getPilotArchPendentiveById(e){return this.pilotArchPendById.get(e)}getArchPendentiveSubcomponentById(e){return this.archPendSubById.get(e)}getTieRodHeritageById(e){return this.tierodHeritageById.get(e)}getIndex(){return this.index}getById(e){return this.byPubId.get(e)}getByName(e){return this.byPubId.get(e)}getOverlay(e){return this.overlayByName.get(e)}getAllElements(){return this.index?.elements??[]}getAllOverlays(){return this.index?.overlays??[]}getUniqueClasses(){return this.uniqueClasses}getElementsByCategory(e){return this.byCategory.get(e)??[]}getCategoryMap(){return this.byCategory}searchElements(e,t=""){const n=e.trim().toLowerCase();return this.getAllElements().filter(s=>t&&s.ifc_class!==t?!1:n?s.name.toLowerCase().includes(n)||s.wing.toLowerCase().includes(n)||s.ifc_class.toLowerCase().includes(n)||s.material_note.toLowerCase().includes(n):!0)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Er="172",Ms={ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,Ul=1,of=2,jd=1,Xd=2,Yn=3,Rn=0,Ht=1,kt=2,vi=0,Ss=1,Ol=2,Bl=3,zl=4,cf=5,Ui=100,lf=101,hf=102,df=103,uf=104,ff=200,pf=201,mf=202,gf=203,Yo=204,qo=205,bf=206,vf=207,_f=208,yf=209,xf=210,Mf=211,Sf=212,Tf=213,Ef=214,Ko=0,Zo=1,Jo=2,Rs=3,Qo=4,ec=5,tc=6,nc=7,Yd=0,Af=1,wf=2,_i=0,Rf=1,Pf=2,Cf=3,qd=4,Lf=5,Df=6,If=7,Hl="attached",kf="detached",Kd=300,Ps=301,Cs=302,ic=303,sc=304,Ba=306,Ls=1e3,pi=1001,Ia=1002,jt=1003,Zd=1004,ar=1005,rn=1006,Ta=1007,Zn=1008,ei=1009,Jd=1010,Qd=1011,gr=1012,Jc=1013,zi=1014,wn=1015,Ar=1016,Qc=1017,el=1018,Ds=1020,eu=35902,tu=1021,nu=1022,un=1023,iu=1024,su=1025,Ts=1026,Is=1027,tl=1028,nl=1029,ru=1030,il=1031,sl=1033,Ea=33776,Aa=33777,wa=33778,Ra=33779,rc=35840,ac=35841,oc=35842,cc=35843,lc=36196,hc=37492,dc=37496,uc=37808,fc=37809,pc=37810,mc=37811,gc=37812,bc=37813,vc=37814,_c=37815,yc=37816,xc=37817,Mc=37818,Sc=37819,Tc=37820,Ec=37821,Pa=36492,Ac=36494,wc=36495,au=36283,Rc=36284,Pc=36285,Cc=36286,br=2300,vr=2301,qa=2302,Gl=2400,Vl=2401,$l=2402,Nf=2500,Ff=0,ou=1,Lc=2,Uf=3200,Of=3201,cu=0,Bf=1,ui="",Pt="srgb",Xt="srgb-linear",ka="linear",ot="srgb",Wi=7680,Wl=519,zf=512,Hf=513,Gf=514,lu=515,Vf=516,$f=517,Wf=518,jf=519,Dc=35044,jl="300 es",Jn=2e3,Na=2001;class Vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xl=1234567;const lr=Math.PI/180,ks=180/Math.PI;function mn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[r&255]+Ut[r>>8&255]+Ut[r>>16&255]+Ut[r>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ue(r,e,t){return Math.max(e,Math.min(t,r))}function rl(r,e){return(r%e+e)%e}function Xf(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Yf(r,e,t){return r!==e?(t-r)/(e-r):0}function hr(r,e,t){return(1-t)*r+t*e}function qf(r,e,t,n){return hr(r,e,1-Math.exp(-t*n))}function Kf(r,e=1){return e-Math.abs(rl(r,e*2)-e)}function Zf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Jf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Qf(r,e){return r+Math.floor(Math.random()*(e-r+1))}function ep(r,e){return r+Math.random()*(e-r)}function tp(r){return r*(.5-Math.random())}function np(r){r!==void 0&&(Xl=r);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(r){return r*lr}function sp(r){return r*ks}function rp(r){return(r&r-1)===0&&r!==0}function ap(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function op(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function cp(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const fi={DEG2RAD:lr,RAD2DEG:ks,generateUUID:mn,clamp:Ue,euclideanModulo:rl,mapLinear:Xf,inverseLerp:Yf,lerp:hr,damp:qf,pingpong:Kf,smoothstep:Zf,smootherstep:Jf,randInt:Qf,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:ap,floorPowerOfTwo:op,setQuaternionFromProperEuler:cp,normalize:st,denormalize:An};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,i,s,a,o,c,l){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=i[0],m=i[3],p=i[6],v=i[1],_=i[4],b=i[7],S=i[2],E=i[5],T=i[8];return s[0]=a*y+o*v+c*S,s[3]=a*m+o*_+c*E,s[6]=a*p+o*b+c*T,s[1]=l*y+h*v+d*S,s[4]=l*m+h*_+d*E,s[7]=l*p+h*b+d*T,s[2]=u*y+f*v+g*S,s[5]=u*m+f*_+g*E,s[8]=u*p+f*b+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,f=l*s-a*c,g=t*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(i*l-h*n)*y,e[2]=(o*n-i*a)*y,e[3]=u*y,e[4]=(h*t-i*c)*y,e[5]=(i*s-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new ze;function hu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _r(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lp(){const r=_r("canvas");return r.style.display="block",r}const Yl={};function bs(r){r in Yl||(Yl[r]=!0,console.warn(r))}function hp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function dp(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function up(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ql=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const r={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?ka:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xt]:{primaries:e,whitePoint:n,transfer:ka,toXYZ:ql,fromXYZ:Kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:ql,fromXYZ:Kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),r}const Ye=fp();function Qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Es(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ji;class pp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ji===void 0&&(ji=_r("canvas")),ji.width=e.width,ji.height=e.height;const n=ji.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ji}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_r("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Qn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mp=0;class du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Za(i[a].image)):s.push(Za(i[a]))}else s=Za(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Za(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gp=0;class Dt extends Vi{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=pi,i=pi,s=rn,a=Zn,o=un,c=ei,l=Dt.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=mn(),this.name="",this.source=new du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Kd;Dt.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,i=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,b=(f+1)/2,S=(p+1)/2,E=(h+u)/4,T=(d+y)/4,R=(g+m)/4;return _>b&&_>S?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=T/n):b>S?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=E/i,s=R/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=T/s,i=R/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this.w=Ue(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this.w=Ue(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends Vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Dt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new du(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class uu extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||c!==u||l!==f||h!==g){let m=1-o;const p=c*u+l*f+h*g+d*y,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const S=Math.sqrt(_),E=Math.atan2(S,p*v);m=Math.sin(m*E)/S,o=Math.sin(o*E)/S}const b=o*v;if(c=c*m+u*b,l=l*m+f*b,h=h*m+g*b,d=d*m+y*b,m===1-o){const S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),u=c(n/2),f=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ue(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(e=0,t=0,n=0){w.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new w,Zl=new Fn;class $e{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(s,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Dr.subVectors(this.max,Ws),Xi.subVectors(e.a,Ws),Yi.subVectors(e.b,Ws),qi.subVectors(e.c,Ws),ii.subVectors(Yi,Xi),si.subVectors(qi,Yi),Ei.subVectors(Xi,qi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ei.z,Ei.y,ii.z,0,-ii.x,si.z,0,-si.x,Ei.z,0,-Ei.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ei.y,Ei.x,0];return!Qa(t,Xi,Yi,qi,Dr)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,Xi,Yi,qi,Dr))?!1:(Ir.crossVectors(ii,si),t=[Ir.x,Ir.y,Ir.z],Qa(t,Xi,Yi,qi,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gn=[new w,new w,new w,new w,new w,new w,new w,new w],yn=new w,Lr=new $e,Xi=new w,Yi=new w,qi=new w,ii=new w,si=new w,Ei=new w,Ws=new w,Dr=new w,Ir=new w,Ai=new w;function Qa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ai.fromArray(r,s);const o=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const _p=new $e,js=new w,eo=new w;class Un{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):_p.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(eo)),this.expandByPoint(js.copy(e.center).sub(eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new w,to=new w,kr=new w,ri=new w,no=new w,Nr=new w,io=new w;class Mi{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){to.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(to);const s=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=ri.dot(this.direction),c=-ri.dot(kr),l=ri.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=s*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(to).addScaledVector(kr,u),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){no.subVectors(t,e),Nr.subVectors(n,e),io.crossVectors(no,Nr);let a=this.direction.dot(io),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);const c=o*this.direction.dot(Nr.crossVectors(ri,Nr));if(c<0)return null;const l=o*this.direction.dot(no.cross(ri));if(l<0||c+l>a)return null;const h=-o*ri.dot(io);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(e,t,n,i,s,a,o,c,l,h,d,u,f,g,y,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,u,f,g,y,m)}set(e,t,n,i,s,a,o,c,l,h,d,u,f,g,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ki.setFromMatrixColumn(e,0).length(),s=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,y=l*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,y=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+y,t[1]=c*d,t[5]=y*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,xp)}lookAt(e,t,n){const i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ai.crossVectors(n,tn),ai.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ai.crossVectors(n,tn)),ai.normalize(),Fr.crossVectors(tn,ai),i[0]=ai.x,i[4]=Fr.x,i[8]=tn.x,i[1]=ai.y,i[5]=Fr.y,i[9]=tn.y,i[2]=ai.z,i[6]=Fr.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],_=n[7],b=n[11],S=n[15],E=i[0],T=i[4],R=i[8],M=i[12],x=i[1],C=i[5],I=i[9],L=i[13],F=i[2],z=i[6],G=i[10],j=i[14],H=i[3],Q=i[7],ae=i[11],me=i[15];return s[0]=a*E+o*x+c*F+l*H,s[4]=a*T+o*C+c*z+l*Q,s[8]=a*R+o*I+c*G+l*ae,s[12]=a*M+o*L+c*j+l*me,s[1]=h*E+d*x+u*F+f*H,s[5]=h*T+d*C+u*z+f*Q,s[9]=h*R+d*I+u*G+f*ae,s[13]=h*M+d*L+u*j+f*me,s[2]=g*E+y*x+m*F+p*H,s[6]=g*T+y*C+m*z+p*Q,s[10]=g*R+y*I+m*G+p*ae,s[14]=g*M+y*L+m*j+p*me,s[3]=v*E+_*x+b*F+S*H,s[7]=v*T+_*C+b*z+S*Q,s[11]=v*R+_*I+b*G+S*ae,s[15]=v*M+_*L+b*j+S*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*c*d-i*l*d-s*o*u+n*l*u+i*o*f-n*c*f)+y*(+t*c*f-t*l*u+s*a*u-i*a*f+i*l*h-s*c*h)+m*(+t*l*d-t*o*f-s*a*d+n*a*f+s*o*h-n*l*h)+p*(-i*o*h-t*c*d+t*o*u+i*a*d-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=d*m*l-y*u*l+y*c*f-o*m*f-d*c*p+o*u*p,_=g*u*l-h*m*l-g*c*f+a*m*f+h*c*p-a*u*p,b=h*y*l-g*d*l+g*o*f-a*y*f-h*o*p+a*d*p,S=g*d*c-h*y*c-g*o*u+a*y*u+h*o*m-a*d*m,E=t*v+n*_+i*b+s*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=v*T,e[1]=(y*u*s-d*m*s-y*i*f+n*m*f+d*i*p-n*u*p)*T,e[2]=(o*m*s-y*c*s+y*i*l-n*m*l-o*i*p+n*c*p)*T,e[3]=(d*c*s-o*u*s-d*i*l+n*u*l+o*i*f-n*c*f)*T,e[4]=_*T,e[5]=(h*m*s-g*u*s+g*i*f-t*m*f-h*i*p+t*u*p)*T,e[6]=(g*c*s-a*m*s-g*i*l+t*m*l+a*i*p-t*c*p)*T,e[7]=(a*u*s-h*c*s+h*i*l-t*u*l-a*i*f+t*c*f)*T,e[8]=b*T,e[9]=(g*d*s-h*y*s-g*n*f+t*y*f+h*n*p-t*d*p)*T,e[10]=(a*y*s-g*o*s+g*n*l-t*y*l-a*n*p+t*o*p)*T,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*f-t*o*f)*T,e[12]=S*T,e[13]=(h*y*i-g*d*i+g*n*u-t*y*u-h*n*m+t*d*m)*T,e[14]=(g*o*i-a*y*i-g*n*c+t*y*c+a*n*m-t*o*m)*T,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,f=s*h,g=s*d,y=a*h,m=a*d,p=o*d,v=c*l,_=c*h,b=c*d,S=n.x,E=n.y,T=n.z;return i[0]=(1-(y+p))*S,i[1]=(f+b)*S,i[2]=(g-_)*S,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(u+p))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+_)*T,i[9]=(m-v)*T,i[10]=(1-(u+y))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ki.set(i[0],i[1],i[2]).length();const a=Ki.set(i[4],i[5],i[6]).length(),o=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],xn.copy(this);const l=1/s,h=1/a,d=1/o;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Jn){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(o===Jn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Na)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Jn){const c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*l,f=(n+i)*h;let g,y;if(o===Jn)g=(a+s)*d,y=-2*d;else if(o===Na)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ki=new w,xn=new Ce,yp=new w(0,0,0),xp=new w(1,1,1),ai=new w,Fr=new w,tn=new w,Jl=new Ce,Ql=new Fn;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const eh=new w,Zi=new Fn,$n=new Ce,Ur=new w,Xs=new w,Sp=new w,Tp=new Fn,th=new w(1,0,0),nh=new w(0,1,0),ih=new w(0,0,1),sh={type:"added"},Ep={type:"removed"},Ji={type:"childadded",child:null},so={type:"childremoved",child:null};class ut extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new w,t=new gn,n=new Fn,i=new w(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ze}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Xs,Ur,this.up):$n.lookAt(Ur,Xs,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix($n),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new w(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new w,Wn=new w,ro=new w,jn=new w,Qi=new w,es=new w,rh=new w,ao=new w,oo=new w,co=new w,lo=new Qe,ho=new Qe,uo=new Qe;class Nt{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Mn.subVectors(i,t),Wn.subVectors(n,t),ro.subVectors(e,t);const a=Mn.dot(Mn),o=Mn.dot(Wn),c=Mn.dot(ro),l=Wn.dot(Wn),h=Wn.dot(ro),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return lo.setScalar(0),ho.setScalar(0),uo.setScalar(0),lo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),uo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(lo,s.x),a.addScaledVector(ho,s.y),a.addScaledVector(uo,s.z),a}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Wn.subVectors(e,t),Mn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Nt.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Nt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Qi.subVectors(i,n),es.subVectors(s,n),ao.subVectors(e,n);const c=Qi.dot(ao),l=es.dot(ao);if(c<=0&&l<=0)return t.copy(n);oo.subVectors(e,i);const h=Qi.dot(oo),d=es.dot(oo);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Qi,a);co.subVectors(e,s);const f=Qi.dot(co),g=es.dot(co);if(g>=0&&f<=g)return t.copy(s);const y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(es,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return rh.subVectors(s,i),o=(d-h)/(d-h+(f-g)),t.copy(i).addScaledVector(rh,o);const p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function fo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=rl(e,1),t=Ue(t,0,1),n=Ue(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=fo(a,s,e+1/3),this.g=fo(a,s,e),this.b=fo(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ye.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ue(Ot.r*255,0,255))*65536+Math.round(Ue(Ot.g*255,0,255))*256+Math.round(Ue(Ot.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Ot.copy(this),t);const n=Ot.r,i=Ot.g,s=Ot.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Pt){Ye.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,i=Ot.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Or);const n=hr(oi.h,Or.h,t),i=hr(oi.s,Or.s,t),s=hr(oi.l,Or.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Pe;Pe.NAMES=fu;let Ap=0;class Nn extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Ss,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=qo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fn extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new w,Br=new se;class bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}}class pu extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mu extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wp=0;const ln=new Ce,po=new ut,ts=new w,nn=new $e,Ys=new $e,Rt=new w;class nt extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];nn.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(nn.min,Ys.min),nn.expandByPoint(Rt),Rt.addVectors(nn.max,Ys.max),nn.expandByPoint(Rt)):(nn.expandByPoint(Ys.min),nn.expandByPoint(Ys.max))}nn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Rt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(e,l),Rt.add(ts)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new w,c[R]=new w;const l=new w,h=new w,d=new w,u=new se,f=new se,g=new se,y=new w,m=new w;function p(R,M,x){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(y),o[M].add(y),o[x].add(y),c[R].add(m),c[M].add(m),c[x].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,M=v.length;R<M;++R){const x=v[R],C=x.start,I=x.count;for(let L=C,F=C+I;L<F;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const _=new w,b=new w,S=new w,E=new w;function T(R){S.fromBufferAttribute(i,R),E.copy(S);const M=o[R];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(E,M);const C=b.dot(c[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,M=v.length;R<M;++R){const x=v[R],C=x.start,I=x.count;for(let L=C,F=C+I;L<F;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,d=new w;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new bt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new Ce,wi=new Mi,zr=new Un,oh=new w,Hr=new w,Gr=new w,Vr=new w,mo=new w,$r=new w,ch=new w,Wr=new w;class Ze extends ut{constructor(e=new nt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){$r.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],d=s[c];h!==0&&(mo.fromBufferAttribute(d,e),a?$r.addScaledVector(mo,h):$r.addScaledVector(mo.sub(t),h))}t.add($r)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),wi.copy(e.ray).recast(e.near),!(zr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(zr,oh)===null||wi.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(ah.copy(s).invert(),wi.copy(e.ray).applyMatrix4(ah),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,S=_;b<S;b+=3){const E=o.getX(b),T=o.getX(b+1),R=o.getX(b+2);i=jr(this,p,e,n,l,h,d,E,T,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const v=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);i=jr(this,a,e,n,l,h,d,v,_,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,S=_;b<S;b+=3){const E=b,T=b+1,R=b+2;i=jr(this,p,e,n,l,h,d,E,T,R),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const v=m,_=m+1,b=m+2;i=jr(this,a,e,n,l,h,d,v,_,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Rp(r,e,t,n,i,s,a,o){let c;if(e.side===Ht?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Rn,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:r}}function jr(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Hr),r.getVertexPosition(c,Gr),r.getVertexPosition(l,Vr);const h=Rp(r,e,t,n,Hr,Gr,Vr,ch);if(h){const d=new w;Nt.getBarycoord(ch,Hr,Gr,Vr,d),i&&(h.uv=Nt.getInterpolatedAttribute(i,o,c,l,d,new se)),s&&(h.uv1=Nt.getInterpolatedAttribute(s,o,c,l,d,new se)),a&&(h.normal=Nt.getInterpolatedAttribute(a,o,c,l,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new w,materialIndex:0};Nt.getNormal(Hr,Gr,Vr,u.normal),h.face=u,h.barycoord=d}return h}class Bs extends nt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(y,m,p,v,_,b,S,E,T,R,M){const x=b/T,C=S/R,I=b/2,L=S/2,F=E/2,z=T+1,G=R+1;let j=0,H=0;const Q=new w;for(let ae=0;ae<G;ae++){const me=ae*C-L;for(let Ae=0;Ae<z;Ae++){const Fe=Ae*x-I;Q[y]=Fe*v,Q[m]=me*_,Q[p]=F,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Ae/T),d.push(1-ae/R),j+=1}}for(let ae=0;ae<R;ae++)for(let me=0;me<T;me++){const Ae=u+me+z*ae,Fe=u+me+z*(ae+1),Y=u+(me+1)+z*(ae+1),te=u+(me+1)+z*ae;c.push(Ae,Fe,te),c.push(Fe,Y,te),H+=6}o.addGroup(f,H,M),f+=H,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(r){const e={};for(let t=0;t<r.length;t++){const n=Ns(r[t]);for(const i in n)e[i]=n[i]}return e}function Pp(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function gu(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const Cp={clone:Ns,merge:$t};var Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class bu extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new w,lh=new se,hh=new se;class Wt extends bu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,lh,hh),t.subVectors(hh,lh)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ns=-90,is=1;class Ip extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Wt(ns,is,e,t);i.layers=this.layers,this.add(i);const s=new Wt(ns,is,e,t);s.layers=this.layers,this.add(s);const a=new Wt(ns,is,e,t);a.layers=this.layers,this.add(a);const o=new Wt(ns,is,e,t);o.layers=this.layers,this.add(o);const c=new Wt(ns,is,e,t);c.layers=this.layers,this.add(c);const l=new Wt(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vu extends Dt{constructor(e,t,n,i,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ps,super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kp extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new vu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bs(5,5,5),s=new yi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:vi});s.uniforms.tEquirect.value=t;const a=new Ze(i,s),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=rn),new Ip(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class ol{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _u extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Np{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new w;class cl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const dh=new w,uh=new Qe,fh=new Qe,Fp=new w,ph=new Ce,Xr=new w,go=new Un,mh=new Ce,bo=new Mi;class Up extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hl,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $e),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(i),e.ray.intersectsSphere(go)!==!1&&(mh.copy(i).invert(),bo.copy(e.ray).applyMatrix4(mh),!(this.boundingBox!==null&&bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;uh.fromBufferAttribute(i.attributes.skinIndex,e),fh.fromBufferAttribute(i.attributes.skinWeight,e),dh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=fh.getComponent(s);if(a!==0){const o=uh.getComponent(s);ph.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fp.copy(dh).applyMatrix4(ph),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class yu extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xu extends Dt{constructor(e=null,t=1,n=1,i,s,a,o,c,l=jt,h=jt,d,u){super(null,a,o,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gh=new Ce,Op=new Ce;class ll{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:Op;gh.multiplyMatrices(o,t[s]),gh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ll(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new xu(t,e,e,un,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new yu),this.bones.push(a),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Ic extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ss=new Ce,bh=new Ce,Yr=[],vh=new $e,Bp=new Ce,qs=new Ze,Ks=new Un;class zp extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $e),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),vh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(vh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Ks.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ss),bh.multiplyMatrices(n,ss),qs.matrixWorld=bh,qs.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){const c=Yr[a];c.instanceId=s,c.object=this,t.push(c)}Yr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xu(new Float32Array(i*this.count),i,this.count,tl,wn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const vo=new w,Hp=new w,Gp=new ze;class Dn{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=vo.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gp.getNormalMatrix(e),i=this.coplanarPoint(vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Un,qr=new w;class hl{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],y=i[10],m=i[11],p=i[12],v=i[13],_=i[14],b=i[15];if(n[0].setComponents(c-s,u-l,m-f,b-p).normalize(),n[1].setComponents(c+s,u+l,m+f,b+p).normalize(),n[2].setComponents(c+a,u+h,m+g,b+v).normalize(),n[3].setComponents(c-a,u-h,m-g,b-v).normalize(),n[4].setComponents(c-o,u-d,m-y,b-_).normalize(),t===Jn)n[5].setComponents(c+o,u+d,m+y,b+_).normalize();else if(t===Na)n[5].setComponents(o,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(qr.x=i.normal.x>0?e.max.x:e.min.x,qr.y=i.normal.y>0?e.max.y:e.min.y,qr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yr extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fa=new w,Ua=new w,_h=new Ce,Zs=new Mi,Kr=new Un,_o=new w,yh=new w;class Qt extends ut{constructor(e=new nt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Fa.fromBufferAttribute(t,i-1),Ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fa.distanceTo(Ua);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,e.ray.intersectsSphere(Kr)===!1)return;_h.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(_h);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){const p=h.getX(y),v=h.getX(y+1),_=Zr(this,e,Zs,c,p,v);_&&t.push(_)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(f),p=Zr(this,e,Zs,c,y,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){const p=Zr(this,e,Zs,c,y,y+1);p&&t.push(p)}if(this.isLineLoop){const y=Zr(this,e,Zs,c,g-1,f);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zr(r,e,t,n,i,s){const a=r.geometry.attributes.position;if(Fa.fromBufferAttribute(a,i),Ua.fromBufferAttribute(a,s),t.distanceSqToSegment(Fa,Ua,_o,yh)>n)return;_o.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(_o);if(!(c<e.near||c>e.far))return{distance:c,point:yh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const xh=new w,Mh=new w;class Mu extends Qt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)xh.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xh.distanceTo(Mh);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vp extends Qt{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Su extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Sh=new Ce,kc=new Mi,Jr=new Un,Qr=new w;class $p extends ut{constructor(e=new nt,t=new Su){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=s,e.ray.intersectsSphere(Jr)===!1)return;Sh.copy(i).invert(),kc.copy(e.ray).applyMatrix4(Sh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,y=f;g<y;g++){const m=l.getX(g);Qr.fromBufferAttribute(d,m),Th(Qr,m,c,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)Qr.fromBufferAttribute(d,g),Th(Qr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Th(r,e,t,n,i,s,a){const o=kc.distanceSqToPoint(r);if(o<t){const c=new w;kc.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class kn extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Tu extends Dt{constructor(e,t,n,i,s,a,o,c,l,h=Ts){if(h!==Ts&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=zi),n===void 0&&h===Is&&(n=Ds),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new se:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new w,i=[],s=[],a=[],o=new w,c=new Ce;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new w)}s[0]=new w,a[0]=new w;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ue(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Ue(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class dl extends On{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new se){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wp extends dl{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,d){let u=(a-s)/l-(o-s)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+n*o}}}const ea=new w,yo=new ul,xo=new ul,Mo=new ul;class jp extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%s]:(ea.subVectors(i[0],i[1]).add(i[0]),l=ea);const d=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(ea.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),yo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,y,m),xo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,y,m),Mo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(yo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),xo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Mo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(yo.calc(c),xo.calc(c),Mo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Eh(r,e,t,n,i){const s=(n-e)*.5,a=(i-t)*.5,o=r*r,c=r*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*r+t}function Xp(r,e){const t=1-r;return t*t*e}function Yp(r,e){return 2*(1-r)*r*e}function qp(r,e){return r*r*e}function dr(r,e,t,n){return Xp(r,e)+Yp(r,t)+qp(r,n)}function Kp(r,e){const t=1-r;return t*t*t*e}function Zp(r,e){const t=1-r;return 3*t*t*r*e}function Jp(r,e){return 3*(1-r)*r*r*e}function Qp(r,e){return r*r*r*e}function ur(r,e,t,n,i){return Kp(r,e)+Zp(r,t)+Jp(r,n)+Qp(r,i)}class Eu extends On{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,i.x,s.x,a.x,o.x),ur(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends On{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ur(e,i.x,s.x,a.x,o.x),ur(e,i.y,s.y,a.y,o.y),ur(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Au extends On{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends On{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends On{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends On{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,i.x,s.x,a.x),dr(e,i.y,s.y,a.y),dr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Eh(o,c.x,l.x,h.x,d.x),Eh(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var Ah=Object.freeze({__proto__:null,ArcCurve:Wp,CatmullRomCurve3:jp,CubicBezierCurve:Eu,CubicBezierCurve3:em,EllipseCurve:dl,LineCurve:Au,LineCurve3:tm,QuadraticBezierCurve:wu,QuadraticBezierCurve3:nm,SplineCurve:Ru});class im extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ah[i.type]().fromJSON(i))}return this}}class wh extends im{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Au(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new wu(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){const o=new Eu(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ru(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){const l=new dl(e,t,n,i,s,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fl extends nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const _=new w,b=new w,S=new w;for(let E=0;E<t.length;E+=3)f(t[E+0],_),f(t[E+1],b),f(t[E+2],S),c(_,b,S,v)}function c(v,_,b,S){const E=S+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const M=v.clone().lerp(b,R/E),x=_.clone().lerp(b,R/E),C=E-R;for(let I=0;I<=C;I++)I===0&&R===E?T[R][I]=M:T[R][I]=M.clone().lerp(x,I/C)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){const x=Math.floor(M/2);M%2===0?(u(T[R][x+1]),u(T[R+1][x]),u(T[R][x])):(u(T[R][x+1]),u(T[R+1][x+1]),u(T[R+1][x]))}}function l(v){const _=new w;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(v),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function h(){const v=new w;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];const b=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(b,1-S)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){const _=a[v+0],b=a[v+2],S=a[v+4],E=Math.max(_,b,S),T=Math.min(_,b,S);E>.9&&T<.1&&(_<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,_){const b=v*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function g(){const v=new w,_=new w,b=new w,S=new w,E=new se,T=new se,R=new se;for(let M=0,x=0;M<s.length;M+=9,x+=6){v.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),E.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),R.set(a[x+4],a[x+5]),S.copy(v).add(_).add(b).divideScalar(3);const C=m(S);y(E,x+0,v,C),y(T,x+2,_,C),y(R,x+4,b,C)}}function y(v,_,b,S){S<0&&v.x===1&&(a[_]=v.x-1),b.x===0&&b.z===0&&(a[_]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.vertices,e.indices,e.radius,e.details)}}class Pu extends wh{constructor(e){super(e),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new wh().fromJSON(i))}return this}}const sm={triangulate:function(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Cu(r,0,i,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,d,u,f;if(n&&(s=lm(r,e,s,t)),r.length>80*t){o=l=r[0],c=h=r[1];for(let g=t;g<i;g+=t)d=r[g],u=r[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return xr(s,a,t,o,c,f,0),a}};function Cu(r,e,t,n,i){let s,a;if(i===ym(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Rh(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Rh(s,r[s],r[s+1],a);return a&&za(a,a.next)&&(Sr(a),a=a.next),a}function Gi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(za(t,t.next)||ft(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(r,e,t,n,i,s,a){if(!r)return;!a&&s&&pm(r,n,i,s);let o=r,c,l;for(;r.prev!==r.next;){if(c=r.prev,l=r.next,s?am(r,n,i,s):rm(r)){e.push(c.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Sr(r),r=l.next,o=l.next;continue}if(r=l,r===o){a?a===1?(r=om(Gi(r),e,t),xr(r,e,t,n,i,s,2)):a===2&&cm(r,e,t,n,i,s):xr(Gi(r),e,t,n,i,s,1);break}}}function rm(r){const e=r.prev,t=r,n=r.next;if(ft(e,t,n)>=0)return!1;const i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,u=i>s?i>a?i:a:s>a?s:a,f=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&_s(i,o,s,c,a,l,g.x,g.y)&&ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function am(r,e,t,n){const i=r.prev,s=r,a=r.next;if(ft(i,s,a)>=0)return!1;const o=i.x,c=s.x,l=a.x,h=i.y,d=s.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,y=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,p=Nc(f,g,e,t,n),v=Nc(y,m,e,t,n);let _=r.prevZ,b=r.nextZ;for(;_&&_.z>=p&&b&&b.z<=v;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&_s(o,h,c,d,l,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&_s(o,h,c,d,l,u,b.x,b.y)&&ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&_s(o,h,c,d,l,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==i&&b!==a&&_s(o,h,c,d,l,u,b.x,b.y)&&ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function om(r,e,t){let n=r;do{const i=n.prev,s=n.next.next;!za(i,s)&&Lu(i,n,n.next,s)&&Mr(i,s)&&Mr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Sr(n),Sr(n.next),n=r=s),n=n.next}while(n!==r);return Gi(n)}function cm(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bm(a,o)){let c=Du(a,o);a=Gi(a,a.next),c=Gi(c,c.next),xr(a,e,t,n,i,s,0),xr(c,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function lm(r,e,t,n){const i=[];let s,a,o,c,l;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:r.length,l=Cu(r,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(gm(l));for(i.sort(hm),s=0;s<i.length;s++)t=dm(i[s],t);return t}function hm(r,e){return r.x-e.x}function dm(r,e){const t=um(r,e);if(!t)return e;const n=Du(t,r);return Gi(n,n.next),Gi(t,t.next)}function um(r,e){let t=e,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=s&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===s))return i}t=t.next}while(t!==e);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,d;t=i;do s>=t.x&&t.x>=c&&s!==t.x&&_s(a<l?s:n,a,c,l,a<l?n:s,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(s-t.x),Mr(t,r)&&(d<h||d===h&&(t.x>i.x||t.x===i.x&&fm(i,t)))&&(i=t,h=d)),t=t.next;while(t!==o);return i}function fm(r,e){return ft(r.prev,r,e.prev)<0&&ft(e.next,r,r.next)<0}function pm(r,e,t,n){let i=r;do i.z===0&&(i.z=Nc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,mm(i)}function mm(r){let e,t,n,i,s,a,o,c,l=1;do{for(t=r,r=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,o--):(i=n,n=n.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,l*=2}while(a>1);return r}function Nc(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function gm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function _s(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function bm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!vm(r,e)&&(Mr(r,e)&&Mr(e,r)&&_m(r,e)&&(ft(r.prev,r,e.prev)||ft(r,e.prev,e))||za(r,e)&&ft(r.prev,r,r.next)>0&&ft(e.prev,e,e.next)>0)}function ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function za(r,e){return r.x===e.x&&r.y===e.y}function Lu(r,e,t,n){const i=na(ft(r,e,t)),s=na(ft(r,e,n)),a=na(ft(t,n,r)),o=na(ft(t,n,e));return!!(i!==s&&a!==o||i===0&&ta(r,t,e)||s===0&&ta(r,n,e)||a===0&&ta(t,r,n)||o===0&&ta(t,e,n))}function ta(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function na(r){return r>0?1:r<0?-1:0}function vm(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Mr(r,e){return ft(r.prev,r,r.next)<0?ft(r,e,r.next)>=0&&ft(r,r.prev,e)>=0:ft(r,e,r.prev)<0||ft(r,r.next,e)<0}function _m(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Du(r,e){const t=new Fc(r.i,r.x,r.y),n=new Fc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Rh(r,e,t,n){const i=new Fc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Fc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ym(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class fr{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return fr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];Ph(e),Ch(n,e);let a=e.length;t.forEach(Ph);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,Ch(n,t[c]);const o=sm.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function Ph(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ch(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class pl extends fl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pl(e.radius,e.detail)}}class Ha extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){const v=p*u-a;for(let _=0;_<l;_++){const b=_*d-s;g.push(b,-v,0),y.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const _=v+l*p,b=v+l*(p+1),S=v+1+l*(p+1),E=v+1+l*p;f.push(_,b,E),f.push(b,S,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.width,e.height,e.widthSegments,e.heightSegments)}}class ml extends nt{constructor(e=new Pu([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],s=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new _t(i,3)),this.setAttribute("normal",new _t(s,3)),this.setAttribute("uv",new _t(a,2));function l(h){const d=i.length/3,u=h.extractPoints(t);let f=u.shape;const g=u.holes;fr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];fr.isClockWise(v)===!0&&(g[m]=v.reverse())}const y=fr.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){const v=y[m],_=v[0]+d,b=v[1]+d,S=v[2]+d;n.push(_,b,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return xm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,s=e.shapes.length;i<s;i++){const a=t[e.shapes[i]];n.push(a)}return new ml(n,e.curveSegments)}}function xm(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){const i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}class gl extends nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new w,u=new w,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){const v=[],_=p/n;let b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const E=S/t;d.x=-e*Math.cos(i+E*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(i+E*s)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(E+b,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const _=h[p][v+1],b=h[p][v],S=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(_,b,E),(p!==n-1||c<Math.PI)&&f.push(b,S,E)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xi extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends xi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mm extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sm extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ia(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Tm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Em(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Lh(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Iu(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class wr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Am extends wr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:s=e,o=2*t-n;break;case $l:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vl:a=e,c=2*n-t;break;case $l:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,v=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let S=0;S!==o;++S)s[S]=p*a[h+S]+v*a[l+S]+_*a[c+S]+b*a[d+S];return s}}class wm extends wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}}class Rm extends wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class zn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Am(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Tm(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qa,s=e.length-1;let a=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=vr;class zs extends zn{constructor(e,t,n){super(e,t,n)}}zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=br;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class ku extends zn{}ku.prototype.ValueTypeName="color";class Fs extends zn{}Fs.prototype.ValueTypeName="number";class Pm extends wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Fn.slerpFlat(s,0,a,l-o,a,l,c);return s}}class Us extends zn{InterpolantFactoryMethodLinear(e){return new Pm(this.times,this.values,this.getValueSize(),e)}}Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Hs extends zn{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=br;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends zn{}Os.prototype.ValueTypeName="vector";class Cm{constructor(e="",t=-1,n=[],i=Nf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Dm(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const h=Em(c);c=Lh(c,1,h),l=Lh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Fs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,y){if(f.length!==0){const m=[],p=[];Iu(f,m,p,g),m.length!==0&&y.push(new d(u,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let y=0;y<u[g].morphTargets.length;y++)f[u[g].morphTargets[y]]=-1;for(const y in f){const m=[],p=[];for(let v=0;v!==u[g].morphTargets.length;++v){const _=u[g];m.push(_.time),p.push(_.morphTarget===y?1:0)}i.push(new Fs(".morphTargetInfluence["+y+"]",m,p))}c=f.length*a}else{const f=".bones["+t[d].name+"]";n(Os,f+".position",u,"pos",i),n(Us,f+".quaternion",u,"rot",i),n(Os,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lm(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fs;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return ku;case"quaternion":return Us;case"bool":case"boolean":return zs;case"string":return Hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Dm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Lm(r.type);if(r.times===void 0){const t=[],n=[];Iu(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const mi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Im{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const km=new Im;class Gs{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xn={};class Nm extends Error{constructor(e,t){super(e),this.response=t}}class Nu extends Gs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=mi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:n,onError:i});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Xn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let y=0;const m=new ReadableStream({start(p){v();function v(){d.read().then(({done:_,value:b})=>{if(_)p.close();else{y+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let E=0,T=h.length;E<T;E++){const R=h[E];R.onProgress&&R.onProgress(S)}p.enqueue(b),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Nm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{mi.add(e,l);const h=Xn[e];delete Xn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=Xn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Xn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Fm extends Gs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=mi.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=_r("img");function c(){h(),mi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Um extends Gs{constructor(e){super(e)}load(e,t,n,i){const s=new Dt,a=new Fm(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Ga extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Om extends Ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const So=new Ce,Dh=new w,Ih=new w;class bl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dh),Ih.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ih),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Bm extends bl{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class zm extends Ga{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Bm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const kh=new Ce,Js=new w,To=new w;class Hm extends bl{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Js.setFromMatrixPosition(e.matrixWorld),n.position.copy(Js),To.copy(n.position),To.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-Js.x,-Js.y,-Js.z),kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh)}}class Fu extends Ga{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vl extends bu{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gm extends bl{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uc extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Vm extends Gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=mi.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return mi.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),mi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});mi.add(e,c),s.manager.itemStart(e)}}class $m extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const _l="\\[\\]\\.:\\/",Wm=new RegExp("["+_l+"]","g"),yl="[^"+_l+"]",jm="[^"+_l.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",yl),Ym=/(WCOD+)?/.source.replace("WCOD",jm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),Zm=new RegExp("^"+Xm+Ym+qm+Km+"$"),Jm=["material","materials","bones","map"];class Qm{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(e){const t=Zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Jm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Qm;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Nh=new Ce;class eg{constructor(e,t,n=0,i=1/0){this.ray=new Mi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nh),this}intersectObject(e,t=!0,n=[]){return Oc(e,this,n,t),n.sort(Fh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Oc(e[i],this,n,t);return n.sort(Fh),n}}function Fh(r,e){return r.distance-e.distance}function Oc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Oc(s[a],e,t,!0)}}class Uh{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ue(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Oh=new w,sa=new w;class ti{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Oh.subVectors(e,this.start),sa.subVectors(this.end,this.start);const n=sa.dot(sa);let s=sa.dot(Oh)/n;return t&&(s=Ue(s,0,1)),s}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Va extends Mu{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new nt;s.setIndex(new bt(n,1)),s.setAttribute("position",new _t(i,3)),super(s,new yr({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class tg extends Vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Bh(r,e,t,n){const i=ng(n);switch(t){case tu:return r*e;case iu:return r*e;case su:return r*e*2;case tl:return r*e/i.components*i.byteLength;case nl:return r*e/i.components*i.byteLength;case ru:return r*e*2/i.components*i.byteLength;case il:return r*e*2/i.components*i.byteLength;case nu:return r*e*3/i.components*i.byteLength;case un:return r*e*4/i.components*i.byteLength;case sl:return r*e*4/i.components*i.byteLength;case Ea:case Aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(r,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(r,8)*Math.max(e,8)/2;case lc:case hc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Pa:case Ac:case wc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case au:case Rc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Pc:case Cc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(r){switch(r){case ei:case Jd:return{byteLength:1,components:1};case gr:case Qd:case Ar:return{byteLength:2,components:1};case Qc:case el:return{byteLength:2,components:4};case zi:case Jc:case wn:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Er}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Er);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ig(r){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(r.bindBuffer(l,o),d.length===0)r.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const y=d[f];r.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ib=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ab=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fb=`#if defined( USE_POINTS_UV )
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
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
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
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ub=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ob=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Gb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$b=`#ifdef USE_SKINNING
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
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,Xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sv=`uniform sampler2D t2D;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`uniform float scale;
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
}`,gv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,_v=`#define LAMBERT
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
}`,yv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,Tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ev=`#define PHONG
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
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wv=`#define STANDARD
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
}`,Rv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Pv=`#define TOON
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
}`,Cv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:cg,alphatest_pars_fragment:lg,aomap_fragment:hg,aomap_pars_fragment:dg,batching_pars_vertex:ug,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:bg,bumpmap_pars_fragment:vg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:Mg,color_fragment:Sg,color_pars_fragment:Tg,color_pars_vertex:Eg,color_vertex:Ag,common:wg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ig,colorspace_fragment:kg,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Kg,envmap_vertex:zg,fog_vertex:Hg,fog_pars_vertex:Gg,fog_fragment:Vg,fog_pars_fragment:$g,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:jg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:Yg,lights_pars_begin:qg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:eb,lights_physical_fragment:tb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:sb,lights_fragment_end:rb,logdepthbuf_fragment:ab,logdepthbuf_pars_fragment:ob,logdepthbuf_pars_vertex:cb,logdepthbuf_vertex:lb,map_fragment:hb,map_pars_fragment:db,map_particle_fragment:ub,map_particle_pars_fragment:fb,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:bb,morphnormal_vertex:vb,morphtarget_pars_vertex:_b,morphtarget_vertex:yb,normal_fragment_begin:xb,normal_fragment_maps:Mb,normal_pars_fragment:Sb,normal_pars_vertex:Tb,normal_vertex:Eb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Cb,opaque_fragment:Lb,packing:Db,premultiplied_alpha_fragment:Ib,project_vertex:kb,dithering_fragment:Nb,dithering_pars_fragment:Fb,roughnessmap_fragment:Ub,roughnessmap_pars_fragment:Ob,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:zb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Gb,skinbase_vertex:Vb,skinning_pars_vertex:$b,skinning_vertex:Wb,skinnormal_vertex:jb,specularmap_fragment:Xb,specularmap_pars_fragment:Yb,tonemapping_fragment:qb,tonemapping_pars_fragment:Kb,transmission_fragment:Zb,transmission_pars_fragment:Jb,uv_pars_fragment:Qb,uv_pars_vertex:ev,uv_vertex:tv,worldpos_vertex:nv,background_vert:iv,background_frag:sv,backgroundCube_vert:rv,backgroundCube_frag:av,cube_vert:ov,cube_frag:cv,depth_vert:lv,depth_frag:hv,distanceRGBA_vert:dv,distanceRGBA_frag:uv,equirect_vert:fv,equirect_frag:pv,linedashed_vert:mv,linedashed_frag:gv,meshbasic_vert:bv,meshbasic_frag:vv,meshlambert_vert:_v,meshlambert_frag:yv,meshmatcap_vert:xv,meshmatcap_frag:Mv,meshnormal_vert:Sv,meshnormal_frag:Tv,meshphong_vert:Ev,meshphong_frag:Av,meshphysical_vert:wv,meshphysical_frag:Rv,meshtoon_vert:Pv,meshtoon_frag:Cv,points_vert:Lv,points_frag:Dv,shadow_vert:Iv,shadow_frag:kv,sprite_vert:Nv,sprite_frag:Fv},ce={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},In={basic:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:$t([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:$t([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:$t([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:$t([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:$t([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:$t([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:$t([ce.common,ce.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:$t([ce.lights,ce.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};In.physical={uniforms:$t([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const ra={r:0,b:0,g:0},Pi=new gn,Uv=new Ce;function Ov(r,e,t,n,i,s,a){const o=new Pe(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?t:e).get(b)),b}function y(_){let b=!1;const S=g(_);S===null?p(o,c):S&&S.isColor&&(p(S,1),b=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===Ba)?(h===void 0&&(h=new Ze(new Bs(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Ns(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(b.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Pi)),h.material.toneMapped=Ye.getTransfer(S.colorSpace)!==ot,(d!==S||u!==S.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ze(new Ha(2,2),new yi({name:"BackgroundMaterial",uniforms:Ns(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(S.colorSpace)!==ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,d=S,u=S.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,b){_.getRGB(ra,gu(r)),n.buffers.color.setClear(ra.r,ra.g,ra.b,b,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:y,addToRenderList:m,dispose:v}}function Bv(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(x,C,I,L,F){let z=!1;const G=d(L,I,C);s!==G&&(s=G,l(s.object)),z=f(x,L,I,F),z&&g(x,L,I,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(x,C,I,L),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return r.createVertexArray()}function l(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function d(x,C,I){const L=I.wireframe===!0;let F=n[x.id];F===void 0&&(F={},n[x.id]=F);let z=F[C.id];z===void 0&&(z={},F[C.id]=z);let G=z[L];return G===void 0&&(G=u(c()),z[L]=G),G}function u(x){const C=[],I=[],L=[];for(let F=0;F<t;F++)C[F]=0,I[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,C,I,L){const F=s.attributes,z=C.attributes;let G=0;const j=I.getAttributes();for(const H in j)if(j[H].location>=0){const ae=F[H];let me=z[H];if(me===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(me=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(me=x.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;G++}return s.attributesNum!==G||s.index!==L}function g(x,C,I,L){const F={},z=C.attributes;let G=0;const j=I.getAttributes();for(const H in j)if(j[H].location>=0){let ae=z[H];ae===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ae=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ae=x.instanceColor));const me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),F[H]=me,G++}s.attributes=F,s.attributesNum=G,s.index=L}function y(){const x=s.newAttributes;for(let C=0,I=x.length;C<I;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){const I=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;I[x]=1,L[x]===0&&(r.enableVertexAttribArray(x),L[x]=1),F[x]!==C&&(r.vertexAttribDivisor(x,C),F[x]=C)}function v(){const x=s.newAttributes,C=s.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==x[I]&&(r.disableVertexAttribArray(I),C[I]=0)}function _(x,C,I,L,F,z,G){G===!0?r.vertexAttribIPointer(x,C,I,F,z):r.vertexAttribPointer(x,C,I,L,F,z)}function b(x,C,I,L){y();const F=L.attributes,z=I.getAttributes(),G=C.defaultAttributeValues;for(const j in z){const H=z[j];if(H.location>=0){let Q=F[j];if(Q===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const ae=Q.normalized,me=Q.itemSize,Ae=e.get(Q);if(Ae===void 0)continue;const Fe=Ae.buffer,Y=Ae.type,te=Ae.bytesPerElement,de=Y===r.INT||Y===r.UNSIGNED_INT||Q.gpuType===Jc;if(Q.isInterleavedBufferAttribute){const oe=Q.data,Se=oe.stride,Le=Q.offset;if(oe.isInstancedInterleavedBuffer){for(let N=0;N<H.locationSize;N++)p(H.location+N,oe.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let N=0;N<H.locationSize;N++)m(H.location+N);r.bindBuffer(r.ARRAY_BUFFER,Fe);for(let N=0;N<H.locationSize;N++)_(H.location+N,me/H.locationSize,Y,ae,Se*te,(Le+me/H.locationSize*N)*te,de)}else{if(Q.isInstancedBufferAttribute){for(let oe=0;oe<H.locationSize;oe++)p(H.location+oe,Q.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let oe=0;oe<H.locationSize;oe++)m(H.location+oe);r.bindBuffer(r.ARRAY_BUFFER,Fe);for(let oe=0;oe<H.locationSize;oe++)_(H.location+oe,me/H.locationSize,Y,ae,me*te,me/H.locationSize*oe*te,de)}}else if(G!==void 0){const ae=G[j];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(H.location,ae);break;case 3:r.vertexAttrib3fv(H.location,ae);break;case 4:r.vertexAttrib4fv(H.location,ae);break;default:r.vertexAttrib1fv(H.location,ae)}}}}v()}function S(){R();for(const x in n){const C=n[x];for(const I in C){const L=C[I];for(const F in L)h(L[F].object),delete L[F];delete C[I]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const C=n[x.id];for(const I in C){const L=C[I];for(const F in L)h(L[F].object),delete L[F];delete C[I]}delete n[x.id]}function T(x){for(const C in n){const I=n[C];if(I[x.id]===void 0)continue;const L=I[x.id];for(const F in L)h(L[F].object),delete L[F];delete I[x.id]}}function R(){M(),a=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function zv(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(r.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Hv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==un&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ei&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:S,maxSamples:E}}function Gv(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Dn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const v=s?0:n,_=v*4;let b=p.clippingState||null;c.value=b,b=h(g,u,_,f);for(let S=0;S!==_;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const p=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==y;++_,b+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Vv(r){let e=new WeakMap;function t(a,o){return o===ic?a.mapping=Ps:o===sc&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ic||o===sc)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new kp(c.height);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ys=4,zh=[.125,.215,.35,.446,.526,.582],Oi=20,Eo=new vl,Hh=new Pe;let Ao=null,wo=0,Ro=0,Po=!1;const Fi=(1+Math.sqrt(5))/2,rs=1/Fi,Gh=[new w(-Fi,rs,0),new w(Fi,rs,0),new w(-rs,0,Fi),new w(rs,0,Fi),new w(0,Fi,-rs),new w(0,Fi,rs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Bc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,wo,Ro),this._renderer.xr.enabled=Po,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ps||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Ar,format:un,colorSpace:Xt,depthBuffer:!1},i=Vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$v(s)),this._blurMaterial=Wv(s,e,t)}return i}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,i){const o=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Hh),h.toneMapping=_i,h.autoClear=!1;const f=new fn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Ze(new Bs,f);let y=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Hh),y=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const _=this._cubeSize;aa(i,v*_,p>2?_:0,_,_),h.setRenderTarget(i),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ps||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;aa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gh[(i-s-1)%Gh.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ze(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),y=s/g,m=isFinite(s)?1+Math.floor(h*y):Oi;m>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let v=0;for(let T=0;T<Oi;++T){const R=T/y,M=Math.exp(-R*R/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const b=this._sizeLods[i],S=3*b*(i>_-ys?i-_+ys:0),E=4*(this._cubeSize-b);aa(t,S,E,3*b,2*b),c.setRenderTarget(t),c.render(d,Eo)}}function $v(r){const e=[],t=[],n=[];let i=r;const s=r-ys+1+zh.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>r-ys?c=zh[a-r+ys-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,v=new Float32Array(y*g*f),_=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,R=E>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(M,y*g*E),_.set(u,m*g*E);const x=[E,E,E,E,E,E];b.set(x,p*g*E)}const S=new nt;S.setAttribute("position",new bt(v,y)),S.setAttribute("uv",new bt(_,m)),S.setAttribute("faceIndex",new bt(b,p)),e.push(S),i>ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vh(r,e,t){const n=new Hi(r,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Wv(r,e,t){const n=new Float32Array(Oi),i=new w(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function $h(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Wh(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function xl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jv(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ic||c===sc,h=c===Ps||c===Cs;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Bc(r)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Bc(r)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Xv(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&bs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Yv(r,e,t,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let y=0;if(f!==null){const v=f.array;y=f.version;for(let _=0,b=v.length;_<b;_+=3){const S=v[_+0],E=v[_+1],T=v[_+2];u.push(S,E,E,T,T,S)}}else if(g!==void 0){const v=g.array;y=g.version;for(let _=0,b=v.length/3-1;_<b;_+=3){const S=_+0,E=_+1,T=_+2;u.push(S,E,E,T,T,S)}}else return;const m=new(hu(u)?mu:pu)(u,1);m.version=y;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function qv(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,f){r.drawElements(n,f,s,u*a),t.update(f,n,1)}function l(u,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(u,f,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,y,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*y[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Kv(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Zv(r,e,t){const n=new WeakMap,i=new Qe;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),y===!0&&(b=2),m===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*E*4*d),R=new uu(T,S,E,d);R.type=wn,R.needsUpdate=!0;const M=b*4;for(let C=0;C<d;C++){const I=p[C],L=v[C],F=_[C],z=S*E*4*C;for(let G=0;G<I.count;G++){const j=G*M;g===!0&&(i.fromBufferAttribute(I,G),T[z+j+0]=i.x,T[z+j+1]=i.y,T[z+j+2]=i.z,T[z+j+3]=0),y===!0&&(i.fromBufferAttribute(L,G),T[z+j+4]=i.x,T[z+j+5]=i.y,T[z+j+6]=i.z,T[z+j+7]=0),m===!0&&(i.fromBufferAttribute(F,G),T[z+j+8]=i.x,T[z+j+9]=i.y,T[z+j+10]=i.z,T[z+j+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new se(S,E)},n.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",y),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Jv(r,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Ou=new Dt,jh=new Tu(1,1),Bu=new uu,zu=new vp,Hu=new vu,Xh=[],Yh=[],qh=new Float32Array(16),Kh=new Float32Array(9),Zh=new Float32Array(4);function Vs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Xh[i];if(s===void 0&&(s=new Float32Array(i),Xh[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function At(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function wt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function $a(r,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Qv(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function e_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2fv(this.addr,e),wt(t,e)}}function t_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;r.uniform3fv(this.addr,e),wt(t,e)}}function n_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4fv(this.addr,e),wt(t,e)}}function i_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;Zh.set(n),r.uniformMatrix2fv(this.addr,!1,Zh),wt(t,n)}}function s_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;Kh.set(n),r.uniformMatrix3fv(this.addr,!1,Kh),wt(t,n)}}function r_(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;qh.set(n),r.uniformMatrix4fv(this.addr,!1,qh),wt(t,n)}}function a_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function o_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2iv(this.addr,e),wt(t,e)}}function c_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3iv(this.addr,e),wt(t,e)}}function l_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4iv(this.addr,e),wt(t,e)}}function h_(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function d_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;r.uniform2uiv(this.addr,e),wt(t,e)}}function u_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;r.uniform3uiv(this.addr,e),wt(t,e)}}function f_(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;r.uniform4uiv(this.addr,e),wt(t,e)}}function p_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(jh.compareFunction=lu,s=jh):s=Ou,t.setTexture2D(e||s,i)}function m_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zu,i)}function g_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hu,i)}function b_(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bu,i)}function v_(r){switch(r){case 5126:return Qv;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return d_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return b_}}function __(r,e){r.uniform1fv(this.addr,e)}function y_(r,e){const t=Vs(e,this.size,2);r.uniform2fv(this.addr,t)}function x_(r,e){const t=Vs(e,this.size,3);r.uniform3fv(this.addr,t)}function M_(r,e){const t=Vs(e,this.size,4);r.uniform4fv(this.addr,t)}function S_(r,e){const t=Vs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function T_(r,e){const t=Vs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function E_(r,e){const t=Vs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function A_(r,e){r.uniform1iv(this.addr,e)}function w_(r,e){r.uniform2iv(this.addr,e)}function R_(r,e){r.uniform3iv(this.addr,e)}function P_(r,e){r.uniform4iv(this.addr,e)}function C_(r,e){r.uniform1uiv(this.addr,e)}function L_(r,e){r.uniform2uiv(this.addr,e)}function D_(r,e){r.uniform3uiv(this.addr,e)}function I_(r,e){r.uniform4uiv(this.addr,e)}function k_(r,e,t){const n=this.cache,i=e.length,s=$a(t,i);At(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ou,s[a])}function N_(r,e,t){const n=this.cache,i=e.length,s=$a(t,i);At(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||zu,s[a])}function F_(r,e,t){const n=this.cache,i=e.length,s=$a(t,i);At(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Hu,s[a])}function U_(r,e,t){const n=this.cache,i=e.length,s=$a(t,i);At(n,s)||(r.uniform1iv(this.addr,s),wt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Bu,s[a])}function O_(r){switch(r){case 5126:return __;case 35664:return y_;case 35665:return x_;case 35666:return M_;case 35674:return S_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return A_;case 35667:case 35671:return w_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return C_;case 36294:return L_;case 36295:return D_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v_(t.type)}}class z_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}}class H_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function Jh(r,e){r.seq.push(e),r.map[e.id]=e}function G_(r,e,t){const n=r.name,i=n.length;for(Co.lastIndex=0;;){const s=Co.exec(n),a=Co.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Jh(t,l===void 0?new B_(o,r,e):new z_(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new H_(o),Jh(t,d)),t=d}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);G_(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Qh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const V_=37297;let $_=0;function W_(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ed=new ze;function j_(r){Ye._getMatrix(ed,Ye.workingColorSpace,r);const e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(r)){case ka:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function td(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+W_(r.getShaderSource(e),a)}else return i}function X_(r,e){const t=j_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(r,e){let t;switch(e){case Rf:t="Linear";break;case Pf:t="Reinhard";break;case Cf:t="Cineon";break;case qd:t="ACESFilmic";break;case Df:t="AgX";break;case If:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new w;function q_(){Ye.getLuminanceCoefficients(oa);const r=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function Z_(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J_(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function or(r){return r!==""}function nd(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(r){return r.replace(Q_,ty)}const ey=new Map;function ty(r,e){let t=Ge[e];if(t===void 0){const n=ey.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}const ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(r){return r.replace(ny,iy)}function iy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rd(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function ry(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ps:case Cs:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ay(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function oy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case Af:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function cy(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ly(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=sy(t),l=ry(t),h=ay(t),d=oy(t),u=cy(t),f=K_(t),g=Z_(s),y=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ge.tonemapping_pars_fragment:"",t.toneMapping!==_i?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=zc(a),a=nd(a,t),a=id(a,t),o=zc(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=v+m+a,b=v+p+o,S=Qh(i,i.VERTEX_SHADER,_),E=Qh(i,i.FRAGMENT_SHADER,b);i.attachShader(y,S),i.attachShader(y,E),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function T(C){if(r.debug.checkShaderErrors){const I=i.getProgramInfoLog(y).trim(),L=i.getShaderInfoLog(S).trim(),F=i.getShaderInfoLog(E).trim();let z=!0,G=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,S,E);else{const j=td(i,S,"vertex"),H=td(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||F==="")&&(G=!1);G&&(C.diagnostics={runnable:z,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}i.deleteShader(S),i.deleteShader(E),R=new Ca(i,y),M=J_(i,y)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(y,V_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=E,this}let hy=0;class dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new uy(e),t.set(e,n)),n}}class uy{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}}function fy(r,e,t,n,i,s,a){const o=new al,c=new dy,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,C,I,L){const F=I.fog,z=L.geometry,G=M.isMeshStandardMaterial?I.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),H=j&&j.mapping===Ba?j.image.height:null,Q=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,me=ae!==void 0?ae.length:0;let Ae=0;z.morphAttributes.position!==void 0&&(Ae=1),z.morphAttributes.normal!==void 0&&(Ae=2),z.morphAttributes.color!==void 0&&(Ae=3);let Fe,Y,te,de;if(Q){const it=In[Q];Fe=it.vertexShader,Y=it.fragmentShader}else Fe=M.vertexShader,Y=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),de=c.getFragmentShaderID(M);const oe=r.getRenderTarget(),Se=r.state.buffers.depth.getReversed(),Le=L.isInstancedMesh===!0,N=L.isBatchedMesh===!0,ne=!!M.map,xe=!!M.matcap,Oe=!!j,k=!!M.aoMap,qt=!!M.lightMap,We=!!M.bumpMap,je=!!M.normalMap,Ee=!!M.displacementMap,ht=!!M.emissiveMap,Te=!!M.metalnessMap,D=!!M.roughnessMap,A=M.anisotropy>0,V=M.clearcoat>0,K=M.dispersion>0,ee=M.iridescence>0,q=M.sheen>0,Me=M.transmission>0,ue=A&&!!M.anisotropyMap,be=V&&!!M.clearcoatMap,qe=V&&!!M.clearcoatNormalMap,re=V&&!!M.clearcoatRoughnessMap,ve=ee&&!!M.iridescenceMap,De=ee&&!!M.iridescenceThicknessMap,Ie=q&&!!M.sheenColorMap,_e=q&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,He=!!M.specularColorMap,lt=!!M.specularIntensityMap,U=Me&&!!M.transmissionMap,le=Me&&!!M.thicknessMap,X=!!M.gradientMap,Z=!!M.alphaMap,pe=M.alphaTest>0,fe=!!M.alphaHash,Be=!!M.extensions;let pt=_i;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(pt=r.toneMapping);const Ft={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:Y,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:de,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:N,batchingColor:N&&L._colorsTexture!==null,instancing:Le,instancingColor:Le&&L.instanceColor!==null,instancingMorph:Le&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Xt,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:xe,envMap:Oe,envMapMode:Oe&&j.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:qt,bumpMap:We,normalMap:je,displacementMap:u&&Ee,emissiveMap:ht,normalMapObjectSpace:je&&M.normalMapType===Bf,normalMapTangentSpace:je&&M.normalMapType===cu,metalnessMap:Te,roughnessMap:D,anisotropy:A,anisotropyMap:ue,clearcoat:V,clearcoatMap:be,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:K,iridescence:ee,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:q,sheenColorMap:Ie,sheenRoughnessMap:_e,specularMap:Xe,specularColorMap:He,specularIntensityMap:lt,transmission:Me,transmissionMap:U,thicknessMap:le,gradientMap:X,opaque:M.transparent===!1&&M.blending===Ss&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:pe,alphaHash:fe,combine:M.combine,mapUv:ne&&y(M.map.channel),aoMapUv:k&&y(M.aoMap.channel),lightMapUv:qt&&y(M.lightMap.channel),bumpMapUv:We&&y(M.bumpMap.channel),normalMapUv:je&&y(M.normalMap.channel),displacementMapUv:Ee&&y(M.displacementMap.channel),emissiveMapUv:ht&&y(M.emissiveMap.channel),metalnessMapUv:Te&&y(M.metalnessMap.channel),roughnessMapUv:D&&y(M.roughnessMap.channel),anisotropyMapUv:ue&&y(M.anisotropyMap.channel),clearcoatMapUv:be&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:De&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(M.sheenRoughnessMap.channel),specularMapUv:Xe&&y(M.specularMap.channel),specularColorMapUv:He&&y(M.specularColorMap.channel),specularIntensityMapUv:lt&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:le&&y(M.thicknessMap.channel),alphaMapUv:Z&&y(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(je||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(ne||Z),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ae,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&Ye.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:ht&&M.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===kt,flipSided:M.side===Ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||N)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)x.push(C),x.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(v(x,M),_(x,M),x.push(r.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function v(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function _(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const x=g[M.type];let C;if(x){const I=In[x];C=Cp.clone(I.uniforms)}else C=M.uniforms;return C}function S(M,x){let C;for(let I=0,L=h.length;I<L;I++){const F=h[I];if(F.cacheKey===x){C=F,++C.usedTimes;break}}return C===void 0&&(C=new ly(r,x,M,s),h.push(C)),C}function E(M){if(--M.usedTimes===0){const x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function py(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function my(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ad(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function od(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,g,y,m){let p=r[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},r[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,u,f,g,y,m){const p=a(d,u,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(d,u,f,g,y,m){const p=a(d,u,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||my),n.length>1&&n.sort(u||ad),i.length>1&&i.sort(u||ad)}function h(){for(let d=e,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function gy(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new od,r.set(n,[a])):i>=s.length?(a=new od,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function by(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Pe};break;case"SpotLight":t={position:new w,direction:new w,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new w,halfWidth:new w,halfHeight:new w};break}return r[e.id]=t,t}}}function vy(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let _y=0;function yy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function xy(r){const e=new by,t=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const i=new w,s=new Ce,a=new Ce;function o(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,v=0,_=0,b=0,S=0,E=0,T=0;l.sort(yy);for(let M=0,x=l.length;M<x;M++){const C=l[M],I=C.color,L=C.intensity,F=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,d+=I.g*L,u+=I.b*L;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],L);T++}else if(C.isDirectionalLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=G,f++}else if(C.isSpotLight){const G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(I).multiplyScalar(L),G.distance=F,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[y]=G;const j=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,j.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[y]=j.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=z,b++}y++}else if(C.isRectAreaLight){const G=e.get(C);G.color.copy(I).multiplyScalar(L),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=G,m++}else if(C.isPointLight){const G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const j=C.shadow,H=t.get(C);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=G,g++}else if(C.isHemisphereLight){const G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(L),G.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==b||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=b,R.numSpotMaps=S,R.numLightProbes=T,n.version=_y++)}function c(l,h){let d=0,u=0,f=0,g=0,y=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const _=l[p];if(_.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(_.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const b=n.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function cd(r){const e=new xy(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function My(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new cd(r),e.set(i,[o])):s>=a.length?(o=new cd(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ey(r,e,t){let n=new hl;const i=new se,s=new se,a=new Qe,o=new Mm({depthPacking:Of}),c=new Sm,l={},h=t.maxTextureSize,d={[Rn]:Ht,[Ht]:Rn,[kt]:kt},u=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Sy,fragmentShader:Ty}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new nt;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ze(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=r.getRenderTarget(),x=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(vi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=p!==Yn&&this.type===Yn,F=p===Yn&&this.type!==Yn;for(let z=0,G=E.length;z<G;z++){const j=E[z],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();if(i.multiply(Q),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||L===!0||F===!0){const me=this.type!==Yn?{minFilter:jt,magFilter:jt}:{};H.map!==null&&H.map.dispose(),H.map=new Hi(i.x,i.y,me),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const ae=H.getViewportCount();for(let me=0;me<ae;me++){const Ae=H.getViewport(me);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),I.viewport(a),H.updateMatrices(j,me),n=H.getFrustum(),b(T,R,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Yn&&v(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,x,C)};function v(E,T){const R=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,R,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,R,f,y,null)}function _(E,T,R,M){let x=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)x=C;else if(x=R.isPointLight===!0?c:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=x.uuid,L=T.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let z=F[L];z===void 0&&(z=x.clone(),F[L]=z,T.addEventListener("dispose",S)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Yn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=r.properties.get(x);I.light=R}return x}function b(E,T,R,M,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const L=e.update(E),F=E.material;if(Array.isArray(F)){const z=L.groups;for(let G=0,j=z.length;G<j;G++){const H=z[G],Q=F[H.materialIndex];if(Q&&Q.visible){const ae=_(E,Q,M,x);E.onBeforeShadow(r,E,T,R,L,ae,H),r.renderBufferDirect(R,null,L,ae,E,H),E.onAfterShadow(r,E,T,R,L,ae,H)}}}else if(F.visible){const z=_(E,F,M,x);E.onBeforeShadow(r,E,T,R,L,z,null),r.renderBufferDirect(R,null,L,z,E,null),E.onAfterShadow(r,E,T,R,L,z,null)}}const I=E.children;for(let L=0,F=I.length;L<F;L++)b(I[L],T,R,M,x)}function S(E){E.target.removeEventListener("dispose",S);for(const R in l){const M=l[R],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ay={[Ko]:Zo,[Jo]:tc,[Qo]:nc,[Rs]:ec,[Zo]:Ko,[tc]:Jo,[nc]:Qo,[ec]:Rs};function wy(r,e){function t(){let U=!1;const le=new Qe;let X=null;const Z=new Qe(0,0,0,0);return{setMask:function(pe){X!==pe&&!U&&(r.colorMask(pe,pe,pe,pe),X=pe)},setLocked:function(pe){U=pe},setClear:function(pe,fe,Be,pt,Ft){Ft===!0&&(pe*=pt,fe*=pt,Be*=pt),le.set(pe,fe,Be,pt),Z.equals(le)===!1&&(r.clearColor(pe,fe,Be,pt),Z.copy(le))},reset:function(){U=!1,X=null,Z.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,X=null,Z=null,pe=null;return{setReversed:function(fe){if(le!==fe){const Be=e.get("EXT_clip_control");le?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const pt=pe;pe=null,this.setClear(pt)}le=fe},getReversed:function(){return le},setTest:function(fe){fe?oe(r.DEPTH_TEST):Se(r.DEPTH_TEST)},setMask:function(fe){X!==fe&&!U&&(r.depthMask(fe),X=fe)},setFunc:function(fe){if(le&&(fe=Ay[fe]),Z!==fe){switch(fe){case Ko:r.depthFunc(r.NEVER);break;case Zo:r.depthFunc(r.ALWAYS);break;case Jo:r.depthFunc(r.LESS);break;case Rs:r.depthFunc(r.LEQUAL);break;case Qo:r.depthFunc(r.EQUAL);break;case ec:r.depthFunc(r.GEQUAL);break;case tc:r.depthFunc(r.GREATER);break;case nc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=fe}},setLocked:function(fe){U=fe},setClear:function(fe){pe!==fe&&(le&&(fe=1-fe),r.clearDepth(fe),pe=fe)},reset:function(){U=!1,X=null,Z=null,pe=null,le=!1}}}function i(){let U=!1,le=null,X=null,Z=null,pe=null,fe=null,Be=null,pt=null,Ft=null;return{setTest:function(it){U||(it?oe(r.STENCIL_TEST):Se(r.STENCIL_TEST))},setMask:function(it){le!==it&&!U&&(r.stencilMask(it),le=it)},setFunc:function(it,vn,Hn){(X!==it||Z!==vn||pe!==Hn)&&(r.stencilFunc(it,vn,Hn),X=it,Z=vn,pe=Hn)},setOp:function(it,vn,Hn){(fe!==it||Be!==vn||pt!==Hn)&&(r.stencilOp(it,vn,Hn),fe=it,Be=vn,pt=Hn)},setLocked:function(it){U=it},setClear:function(it){Ft!==it&&(r.clearStencil(it),Ft=it)},reset:function(){U=!1,le=null,X=null,Z=null,pe=null,fe=null,Be=null,pt=null,Ft=null}}}const s=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,_=null,b=null,S=null,E=null,T=new Pe(0,0,0),R=0,M=!1,x=null,C=null,I=null,L=null,F=null;const z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=j>=2);let Q=null,ae={};const me=r.getParameter(r.SCISSOR_BOX),Ae=r.getParameter(r.VIEWPORT),Fe=new Qe().fromArray(me),Y=new Qe().fromArray(Ae);function te(U,le,X,Z){const pe=new Uint8Array(4),fe=r.createTexture();r.bindTexture(U,fe),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<X;Be++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage2D(le+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe);return fe}const de={};de[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(r.DEPTH_TEST),a.setFunc(Rs),We(!1),je(Ul),oe(r.CULL_FACE),k(vi);function oe(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Se(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Le(U,le){return d[U]!==le?(r.bindFramebuffer(U,le),d[U]=le,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=le),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=le),!0):!1}function N(U,le){let X=f,Z=!1;if(U){X=u.get(le),X===void 0&&(X=[],u.set(le,X));const pe=U.textures;if(X.length!==pe.length||X[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,Be=pe.length;fe<Be;fe++)X[fe]=r.COLOR_ATTACHMENT0+fe;X.length=pe.length,Z=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,Z=!0);Z&&r.drawBuffers(X)}function ne(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const xe={[Ui]:r.FUNC_ADD,[lf]:r.FUNC_SUBTRACT,[hf]:r.FUNC_REVERSE_SUBTRACT};xe[df]=r.MIN,xe[uf]=r.MAX;const Oe={[ff]:r.ZERO,[pf]:r.ONE,[mf]:r.SRC_COLOR,[Yo]:r.SRC_ALPHA,[xf]:r.SRC_ALPHA_SATURATE,[_f]:r.DST_COLOR,[bf]:r.DST_ALPHA,[gf]:r.ONE_MINUS_SRC_COLOR,[qo]:r.ONE_MINUS_SRC_ALPHA,[yf]:r.ONE_MINUS_DST_COLOR,[vf]:r.ONE_MINUS_DST_ALPHA,[Mf]:r.CONSTANT_COLOR,[Sf]:r.ONE_MINUS_CONSTANT_COLOR,[Tf]:r.CONSTANT_ALPHA,[Ef]:r.ONE_MINUS_CONSTANT_ALPHA};function k(U,le,X,Z,pe,fe,Be,pt,Ft,it){if(U===vi){y===!0&&(Se(r.BLEND),y=!1);return}if(y===!1&&(oe(r.BLEND),y=!0),U!==cf){if(U!==m||it!==M){if((p!==Ui||b!==Ui)&&(r.blendEquation(r.FUNC_ADD),p=Ui,b=Ui),it)switch(U){case Ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ol:r.blendFunc(r.ONE,r.ONE);break;case Bl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ol:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,_=null,S=null,E=null,T.set(0,0,0),R=0,m=U,M=it}return}pe=pe||le,fe=fe||X,Be=Be||Z,(le!==p||pe!==b)&&(r.blendEquationSeparate(xe[le],xe[pe]),p=le,b=pe),(X!==v||Z!==_||fe!==S||Be!==E)&&(r.blendFuncSeparate(Oe[X],Oe[Z],Oe[fe],Oe[Be]),v=X,_=Z,S=fe,E=Be),(pt.equals(T)===!1||Ft!==R)&&(r.blendColor(pt.r,pt.g,pt.b,Ft),T.copy(pt),R=Ft),m=U,M=!1}function qt(U,le){U.side===kt?Se(r.CULL_FACE):oe(r.CULL_FACE);let X=U.side===Ht;le&&(X=!X),We(X),U.blending===Ss&&U.transparent===!1?k(vi):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const Z=U.stencilWrite;o.setTest(Z),Z&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Se(r.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){x!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),x=U)}function je(U){U!==af?(oe(r.CULL_FACE),U!==C&&(U===Ul?r.cullFace(r.BACK):U===of?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Se(r.CULL_FACE),C=U}function Ee(U){U!==I&&(G&&r.lineWidth(U),I=U)}function ht(U,le,X){U?(oe(r.POLYGON_OFFSET_FILL),(L!==le||F!==X)&&(r.polygonOffset(le,X),L=le,F=X)):Se(r.POLYGON_OFFSET_FILL)}function Te(U){U?oe(r.SCISSOR_TEST):Se(r.SCISSOR_TEST)}function D(U){U===void 0&&(U=r.TEXTURE0+z-1),Q!==U&&(r.activeTexture(U),Q=U)}function A(U,le,X){X===void 0&&(Q===null?X=r.TEXTURE0+z-1:X=Q);let Z=ae[X];Z===void 0&&(Z={type:void 0,texture:void 0},ae[X]=Z),(Z.type!==U||Z.texture!==le)&&(Q!==X&&(r.activeTexture(X),Q=X),r.bindTexture(U,le||de[U]),Z.type=U,Z.texture=le)}function V(){const U=ae[Q];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(U){Fe.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Fe.copy(U))}function _e(U){Y.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Xe(U,le){let X=l.get(le);X===void 0&&(X=new WeakMap,l.set(le,X));let Z=X.get(U);Z===void 0&&(Z=r.getUniformBlockIndex(le,U.name),X.set(U,Z))}function He(U,le){const Z=l.get(le).get(U);c.get(le)!==Z&&(r.uniformBlockBinding(le,Z,U.__bindingPointIndex),c.set(le,Z))}function lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,ae={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,v=null,_=null,b=null,S=null,E=null,T=new Pe(0,0,0),R=0,M=!1,x=null,C=null,I=null,L=null,F=null,Fe.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:Se,bindFramebuffer:Le,drawBuffers:N,useProgram:ne,setBlending:k,setMaterial:qt,setFlipSided:We,setCullFace:je,setLineWidth:Ee,setPolygonOffset:ht,setScissorTest:Te,activeTexture:D,bindTexture:A,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:ve,texImage3D:De,updateUBOMapping:Xe,uniformBlockBinding:He,texStorage2D:qe,texStorage3D:re,texSubImage2D:q,texSubImage3D:Me,compressedTexSubImage2D:ue,compressedTexSubImage3D:be,scissor:Ie,viewport:_e,reset:lt}}function Ry(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return f?new OffscreenCanvas(D,A):_r("canvas")}function y(D,A,V){let K=1;const ee=Te(D);if((ee.width>V||ee.height>V)&&(K=V/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const q=Math.floor(K*ee.width),Me=Math.floor(K*ee.height);d===void 0&&(d=g(q,Me));const ue=A?g(q,Me):d;return ue.width=q,ue.height=Me,ue.getContext("2d").drawImage(D,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Me+")."),ue}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(D,A,V,K,ee=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=A;if(A===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8)),A===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),A===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8)),A===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),A===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),A===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),A===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),A===r.RGBA){const Me=ee?ka:Ye.getTransfer(K);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=Me===ot?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(D,A){let V;return D?A===null||A===zi||A===Ds?V=r.DEPTH24_STENCIL8:A===wn?V=r.DEPTH32F_STENCIL8:A===gr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===Ds?V=r.DEPTH_COMPONENT24:A===wn?V=r.DEPTH_COMPONENT32F:A===gr&&(V=r.DEPTH_COMPONENT16),V}function S(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==jt&&D.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){const A=D.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&h.delete(A)}function T(D){const A=D.target;A.removeEventListener("dispose",T),x(A)}function R(D){const A=n.get(D);if(A.__webglInit===void 0)return;const V=D.source,K=u.get(V);if(K){const ee=K[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(D),Object.keys(K).length===0&&u.delete(V)}n.remove(D)}function M(D){const A=n.get(D);r.deleteTexture(A.__webglTexture);const V=D.source,K=u.get(V);delete K[A.__cacheKey],a.memory.textures--}function x(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let ee=0;ee<A.__webglFramebuffer[K].length;ee++)r.deleteFramebuffer(A.__webglFramebuffer[K][ee]);else r.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)r.deleteFramebuffer(A.__webglFramebuffer[K]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const V=D.textures;for(let K=0,ee=V.length;K<ee;K++){const q=n.get(V[K]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(D)}let C=0;function I(){C=0}function L(){const D=C;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),C+=1,D}function F(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function z(D,A){const V=n.get(D);if(D.isVideoTexture&&Ee(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,D,A);return}}t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+A)}function G(D,A){const V=n.get(D);if(D.version>0&&V.__version!==D.version){Y(V,D,A);return}t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+A)}function j(D,A){const V=n.get(D);if(D.version>0&&V.__version!==D.version){Y(V,D,A);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+A)}function H(D,A){const V=n.get(D);if(D.version>0&&V.__version!==D.version){te(V,D,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+A)}const Q={[Ls]:r.REPEAT,[pi]:r.CLAMP_TO_EDGE,[Ia]:r.MIRRORED_REPEAT},ae={[jt]:r.NEAREST,[Zd]:r.NEAREST_MIPMAP_NEAREST,[ar]:r.NEAREST_MIPMAP_LINEAR,[rn]:r.LINEAR,[Ta]:r.LINEAR_MIPMAP_NEAREST,[Zn]:r.LINEAR_MIPMAP_LINEAR},me={[zf]:r.NEVER,[jf]:r.ALWAYS,[Hf]:r.LESS,[lu]:r.LEQUAL,[Gf]:r.EQUAL,[Wf]:r.GEQUAL,[Vf]:r.GREATER,[$f]:r.NOTEQUAL};function Ae(D,A){if(A.type===wn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===rn||A.magFilter===Ta||A.magFilter===ar||A.magFilter===Zn||A.minFilter===rn||A.minFilter===Ta||A.minFilter===ar||A.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Q[A.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Q[A.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Q[A.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ae[A.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jt||A.minFilter!==ar&&A.minFilter!==Zn||A.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Fe(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));const K=A.source;let ee=u.get(K);ee===void 0&&(ee={},u.set(K,ee));const q=F(A);if(q!==D.__cacheKey){ee[q]===void 0&&(ee[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[q].usedTimes++;const Me=ee[D.__cacheKey];Me!==void 0&&(ee[D.__cacheKey].usedTimes--,Me.usedTimes===0&&M(A)),D.__cacheKey=q,D.__webglTexture=ee[q].texture}return V}function Y(D,A,V){let K=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=r.TEXTURE_3D);const ee=Fe(D,A),q=A.source;t.bindTexture(K,D.__webglTexture,r.TEXTURE0+V);const Me=n.get(q);if(q.version!==Me.__version||ee===!0){t.activeTexture(r.TEXTURE0+V);const ue=Ye.getPrimaries(Ye.workingColorSpace),be=A.colorSpace===ui?null:Ye.getPrimaries(A.colorSpace),qe=A.colorSpace===ui||ue===be?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=y(A.image,!1,i.maxTextureSize);re=ht(A,re);const ve=s.convert(A.format,A.colorSpace),De=s.convert(A.type);let Ie=_(A.internalFormat,ve,De,A.colorSpace,A.isVideoTexture);Ae(K,A);let _e;const Xe=A.mipmaps,He=A.isVideoTexture!==!0,lt=Me.__version===void 0||ee===!0,U=q.dataReady,le=S(A,re);if(A.isDepthTexture)Ie=b(A.format===Is,A.type),lt&&(He?t.texStorage2D(r.TEXTURE_2D,1,Ie,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,Ie,re.width,re.height,0,ve,De,null));else if(A.isDataTexture)if(Xe.length>0){He&&lt&&t.texStorage2D(r.TEXTURE_2D,le,Ie,Xe[0].width,Xe[0].height);for(let X=0,Z=Xe.length;X<Z;X++)_e=Xe[X],He?U&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,De,_e.data):t.texImage2D(r.TEXTURE_2D,X,Ie,_e.width,_e.height,0,ve,De,_e.data);A.generateMipmaps=!1}else He?(lt&&t.texStorage2D(r.TEXTURE_2D,le,Ie,re.width,re.height),U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,re.width,re.height,ve,De,re.data)):t.texImage2D(r.TEXTURE_2D,0,Ie,re.width,re.height,0,ve,De,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){He&&lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,le,Ie,Xe[0].width,Xe[0].height,re.depth);for(let X=0,Z=Xe.length;X<Z;X++)if(_e=Xe[X],A.format!==un)if(ve!==null)if(He){if(U)if(A.layerUpdates.size>0){const pe=Bh(_e.width,_e.height,A.format,A.type);for(const fe of A.layerUpdates){const Be=_e.data.subarray(fe*pe/_e.data.BYTES_PER_ELEMENT,(fe+1)*pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,fe,_e.width,_e.height,1,ve,Be)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,re.depth,ve,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ie,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,re.depth,ve,De,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Ie,_e.width,_e.height,re.depth,0,ve,De,_e.data)}else{He&&lt&&t.texStorage2D(r.TEXTURE_2D,le,Ie,Xe[0].width,Xe[0].height);for(let X=0,Z=Xe.length;X<Z;X++)_e=Xe[X],A.format!==un?ve!==null?He?U&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,_e.width,_e.height,ve,De,_e.data):t.texImage2D(r.TEXTURE_2D,X,Ie,_e.width,_e.height,0,ve,De,_e.data)}else if(A.isDataArrayTexture)if(He){if(lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,le,Ie,re.width,re.height,re.depth),U)if(A.layerUpdates.size>0){const X=Bh(re.width,re.height,A.format,A.type);for(const Z of A.layerUpdates){const pe=re.data.subarray(Z*X/re.data.BYTES_PER_ELEMENT,(Z+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,re.width,re.height,1,ve,De,pe)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,De,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,re.width,re.height,re.depth,0,ve,De,re.data);else if(A.isData3DTexture)He?(lt&&t.texStorage3D(r.TEXTURE_3D,le,Ie,re.width,re.height,re.depth),U&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,De,re.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,re.width,re.height,re.depth,0,ve,De,re.data);else if(A.isFramebufferTexture){if(lt)if(He)t.texStorage2D(r.TEXTURE_2D,le,Ie,re.width,re.height);else{let X=re.width,Z=re.height;for(let pe=0;pe<le;pe++)t.texImage2D(r.TEXTURE_2D,pe,Ie,X,Z,0,ve,De,null),X>>=1,Z>>=1}}else if(Xe.length>0){if(He&&lt){const X=Te(Xe[0]);t.texStorage2D(r.TEXTURE_2D,le,Ie,X.width,X.height)}for(let X=0,Z=Xe.length;X<Z;X++)_e=Xe[X],He?U&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ve,De,_e):t.texImage2D(r.TEXTURE_2D,X,Ie,ve,De,_e);A.generateMipmaps=!1}else if(He){if(lt){const X=Te(re);t.texStorage2D(r.TEXTURE_2D,le,Ie,X.width,X.height)}U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,De,re)}else t.texImage2D(r.TEXTURE_2D,0,Ie,ve,De,re);m(A)&&p(K),Me.__version=q.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function te(D,A,V){if(A.image.length!==6)return;const K=Fe(D,A),ee=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+V);const q=n.get(ee);if(ee.version!==q.__version||K===!0){t.activeTexture(r.TEXTURE0+V);const Me=Ye.getPrimaries(Ye.workingColorSpace),ue=A.colorSpace===ui?null:Ye.getPrimaries(A.colorSpace),be=A.colorSpace===ui||Me===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const qe=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,ve=[];for(let Z=0;Z<6;Z++)!qe&&!re?ve[Z]=y(A.image[Z],!0,i.maxCubemapSize):ve[Z]=re?A.image[Z].image:A.image[Z],ve[Z]=ht(A,ve[Z]);const De=ve[0],Ie=s.convert(A.format,A.colorSpace),_e=s.convert(A.type),Xe=_(A.internalFormat,Ie,_e,A.colorSpace),He=A.isVideoTexture!==!0,lt=q.__version===void 0||K===!0,U=ee.dataReady;let le=S(A,De);Ae(r.TEXTURE_CUBE_MAP,A);let X;if(qe){He&&lt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,le,Xe,De.width,De.height);for(let Z=0;Z<6;Z++){X=ve[Z].mipmaps;for(let pe=0;pe<X.length;pe++){const fe=X[pe];A.format!==un?Ie!==null?He?U&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Ie,fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,Xe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Ie,_e,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,Xe,fe.width,fe.height,0,Ie,_e,fe.data)}}}else{if(X=A.mipmaps,He&&lt){X.length>0&&le++;const Z=Te(ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,le,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(re){He?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ve[Z].width,ve[Z].height,Ie,_e,ve[Z].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,ve[Z].width,ve[Z].height,0,Ie,_e,ve[Z].data);for(let pe=0;pe<X.length;pe++){const Be=X[pe].image[Z].image;He?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Be.width,Be.height,Ie,_e,Be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,Xe,Be.width,Be.height,0,Ie,_e,Be.data)}}else{He?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ie,_e,ve[Z]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Ie,_e,ve[Z]);for(let pe=0;pe<X.length;pe++){const fe=X[pe];He?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Ie,_e,fe.image[Z]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,Xe,Ie,_e,fe.image[Z])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),q.__version=ee.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function de(D,A,V,K,ee,q){const Me=s.convert(V.format,V.colorSpace),ue=s.convert(V.type),be=_(V.internalFormat,Me,ue,V.colorSpace),qe=n.get(A),re=n.get(V);if(re.__renderTarget=A,!qe.__hasExternalTextures){const ve=Math.max(1,A.width>>q),De=Math.max(1,A.height>>q);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,be,ve,De,A.depth,0,Me,ue,null):t.texImage2D(ee,q,be,ve,De,0,Me,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),je(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,ee,re.__webglTexture,0,We(A)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,ee,re.__webglTexture,q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(D,A,V){if(r.bindRenderbuffer(r.RENDERBUFFER,D),A.depthBuffer){const K=A.depthTexture,ee=K&&K.isDepthTexture?K.type:null,q=b(A.stencilBuffer,ee),Me=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=We(A);je(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,q,A.width,A.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,q,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,D)}else{const K=A.textures;for(let ee=0;ee<K.length;ee++){const q=K[ee],Me=s.convert(q.format,q.colorSpace),ue=s.convert(q.type),be=_(q.internalFormat,Me,ue,q.colorSpace),qe=We(A);V&&je(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,be,A.width,A.height):je(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe,be,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,be,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);const ee=K.__webglTexture,q=We(A);if(A.depthTexture.format===Ts)je(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(A.depthTexture.format===Is)je(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Le(D){const A=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){const ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=K}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Se(A.__webglFramebuffer,D)}else if(V){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=r.createRenderbuffer(),oe(A.__webglDepthbuffer[K],D,!1);else{const ee=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),oe(A.__webglDepthbuffer,D,!1);else{const K=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function N(D,A,V){const K=n.get(D);A!==void 0&&de(K.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Le(D)}function ne(D){const A=D.texture,V=n.get(D),K=n.get(A);D.addEventListener("dispose",T);const ee=D.textures,q=D.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=A.version,a.memory.textures++),q){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let be=0;be<A.mipmaps.length;be++)V.__webglFramebuffer[ue][be]=r.createFramebuffer()}else V.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)V.__webglFramebuffer[ue]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Me)for(let ue=0,be=ee.length;ue<be;ue++){const qe=n.get(ee[ue]);qe.__webglTexture===void 0&&(qe.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&je(D)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const be=ee[ue];V.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);const qe=s.convert(be.format,be.colorSpace),re=s.convert(be.type),ve=_(be.internalFormat,qe,re,be.colorSpace,D.isXRRenderTarget===!0),De=We(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,ve,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ae(r.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)de(V.__webglFramebuffer[ue][be],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else de(V.__webglFramebuffer[ue],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ue=0,be=ee.length;ue<be;ue++){const qe=ee[ue],re=n.get(qe);t.bindTexture(r.TEXTURE_2D,re.__webglTexture),Ae(r.TEXTURE_2D,qe),de(V.__webglFramebuffer,D,qe,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,0),m(qe)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Ae(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)de(V.__webglFramebuffer[be],D,A,r.COLOR_ATTACHMENT0,ue,be);else de(V.__webglFramebuffer,D,A,r.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}D.depthBuffer&&Le(D)}function xe(D){const A=D.textures;for(let V=0,K=A.length;V<K;V++){const ee=A[V];if(m(ee)){const q=v(D),Me=n.get(ee).__webglTexture;t.bindTexture(q,Me),p(q),t.unbindTexture()}}}const Oe=[],k=[];function qt(D){if(D.samples>0){if(je(D)===!1){const A=D.textures,V=D.width,K=D.height;let ee=r.COLOR_BUFFER_BIT;const q=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=n.get(D),ue=A.length>1;if(ue)for(let be=0;be<A.length;be++)t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let be=0;be<A.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);const qe=n.get(A[be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qe,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,ee,r.NEAREST),c===!0&&(Oe.length=0,k.length=0,Oe.push(r.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Oe.push(q),k.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,k)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<A.length;be++){t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,Me.__webglColorRenderbuffer[be]);const qe=n.get(A[be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,qe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const A=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function We(D){return Math.min(i.maxSamples,D.samples)}function je(D){const A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ee(D){const A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function ht(D,A){const V=D.colorSpace,K=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Xt&&V!==ui&&(Ye.getTransfer(V)===ot?(K!==un||ee!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function Te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=N,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=de,this.useMultisampledRTT=je}function Py(r,e){function t(n,i=ui){let s;const a=Ye.getTransfer(i);if(n===ei)return r.UNSIGNED_BYTE;if(n===Qc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===el)return r.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Jd)return r.BYTE;if(n===Qd)return r.SHORT;if(n===gr)return r.UNSIGNED_SHORT;if(n===Jc)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===wn)return r.FLOAT;if(n===Ar)return r.HALF_FLOAT;if(n===tu)return r.ALPHA;if(n===nu)return r.RGB;if(n===un)return r.RGBA;if(n===iu)return r.LUMINANCE;if(n===su)return r.LUMINANCE_ALPHA;if(n===Ts)return r.DEPTH_COMPONENT;if(n===Is)return r.DEPTH_STENCIL;if(n===tl)return r.RED;if(n===nl)return r.RED_INTEGER;if(n===ru)return r.RG;if(n===il)return r.RG_INTEGER;if(n===sl)return r.RGBA_INTEGER;if(n===Ea||n===Aa||n===wa||n===Ra)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===cc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===dc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lc||n===hc)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===pc||n===mc||n===gc||n===bc||n===vc||n===_c||n===yc||n===xc||n===Mc||n===Sc||n===Tc||n===Ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===uc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===Ac||n===wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pa)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===Rc||n===Pc||n===Cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const Cy={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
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

}`;class Iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Dt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yi({vertexShader:Ly,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Ha(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ky extends Vi{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const y=new Iy,m=t.getContextAttributes();let p=null,v=null;const _=[],b=[],S=new se;let E=null;const T=new Wt;T.viewport=new Qe;const R=new Wt;R.viewport=new Qe;const M=[T,R],x=new $m;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=_[Y];return te===void 0&&(te=new Lo,_[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=_[Y];return te===void 0&&(te=new Lo,_[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=_[Y];return te===void 0&&(te=new Lo,_[Y]=te),te.getHandSpace()};function L(Y){const te=b.indexOf(Y.inputSource);if(te===-1)return;const de=_[te];de!==void 0&&(de.update(Y.inputSource,Y.frame,l||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let Y=0;Y<_.length;Y++){const te=b[Y];te!==null&&(b[Y]=null,_[Y].disconnect(te))}C=null,I=null,y.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let de=null,oe=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Is:Ts,oe=m.stencil?Ds:zi);const Le={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(Le),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Hi(u.textureWidth,u.textureHeight,{format:un,type:ei,depthTexture:new Tu(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Hi(f.framebufferWidth,f.framebufferHeight,{format:un,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function z(Y){for(let te=0;te<Y.removed.length;te++){const de=Y.removed[te],oe=b.indexOf(de);oe>=0&&(b[oe]=null,_[oe].disconnect(de))}for(let te=0;te<Y.added.length;te++){const de=Y.added[te];let oe=b.indexOf(de);if(oe===-1){for(let Le=0;Le<_.length;Le++)if(Le>=b.length){b.push(de),oe=Le;break}else if(b[Le]===null){b[Le]=de,oe=Le;break}if(oe===-1)break}const Se=_[oe];Se&&Se.connect(de)}}const G=new w,j=new w;function H(Y,te,de){G.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);const oe=G.distanceTo(j),Se=te.projectionMatrix.elements,Le=de.projectionMatrix.elements,N=Se[14]/(Se[10]-1),ne=Se[14]/(Se[10]+1),xe=(Se[9]+1)/Se[5],Oe=(Se[9]-1)/Se[5],k=(Se[8]-1)/Se[0],qt=(Le[8]+1)/Le[0],We=N*k,je=N*qt,Ee=oe/(-k+qt),ht=Ee*-k;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ht),Y.translateZ(Ee),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Te=N+Ee,D=ne+Ee,A=We-ht,V=je+(oe-ht),K=xe*ne/D*Te,ee=Oe*ne/D*Te;Y.projectionMatrix.makePerspective(A,V,K,ee,Te,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,de=Y.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(de=y.depthFar)),x.near=R.near=T.near=te,x.far=R.far=T.far=de,(C!==x.near||I!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,I=x.far),T.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,x.layers.mask=T.layers.mask|R.layers.mask;const oe=Y.parent,Se=x.cameras;Q(x,oe);for(let Le=0;Le<Se.length;Le++)Q(Se[Le],oe);Se.length===2?H(x,T,R):x.projectionMatrix.copy(T.projectionMatrix),ae(Y,x,oe)};function ae(Y,te,de){de===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let me=null;function Ae(Y,te){if(h=te.getViewerPose(l||a),g=te,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let oe=!1;de.length!==x.cameras.length&&(x.cameras.length=0,oe=!0);for(let Le=0;Le<de.length;Le++){const N=de[Le];let ne=null;if(f!==null)ne=f.getViewport(N);else{const Oe=d.getViewSubImage(u,N);ne=Oe.viewport,Le===0&&(e.setRenderTargetTextures(v,Oe.colorTexture,u.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(v))}let xe=M[Le];xe===void 0&&(xe=new Wt,xe.layers.enable(Le),xe.viewport=new Qe,M[Le]=xe),xe.matrix.fromArray(N.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(N.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(ne.x,ne.y,ne.width,ne.height),Le===0&&(x.matrix.copy(xe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),oe===!0&&x.cameras.push(xe)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Le=d.getDepthInformation(de[0]);Le&&Le.isValid&&Le.texture&&y.init(e,Le,i.renderState)}}for(let de=0;de<_.length;de++){const oe=b[de],Se=_[de];oe!==null&&Se!==void 0&&Se.update(oe,te,l||a)}me&&me(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const Fe=new Uu;Fe.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){me=Y},this.dispose=function(){}}}const Ci=new gn,Ny=new Ce;function Fy(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),_=v.envMap,b=v.envMapRotation;_&&(m.envMap.value=_,Ci.copy(b),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(Ci)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){const b=_.program;n.uniformBlockBinding(v,b)}function l(v,_){let b=i[v.id];b===void 0&&(g(v),b=h(v),i[v.id]=b,v.addEventListener("dispose",m));const S=_.program;n.updateUBOMapping(v,S);const E=e.render.frame;s[v.id]!==E&&(u(v),s[v.id]=E)}function h(v){const _=d();v.__bindingPointIndex=_;const b=r.createBuffer(),S=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,S,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const _=i[v.id],b=v.uniforms,S=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,T=b.length;E<T;E++){const R=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,x=R.length;M<x;M++){const C=R[M];if(f(C,E,M,S)===!0){const I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let z=0;z<L.length;z++){const G=L[z],j=y(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,I+F,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,I,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,_,b,S){const E=v.value,T=_+"_"+b;if(S[T]===void 0)return typeof E=="number"||typeof E=="boolean"?S[T]=E:S[T]=E.clone(),!0;{const R=S[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return S[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){const _=v.uniforms;let b=0;const S=16;for(let T=0,R=_.length;T<R;T++){const M=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,C=M.length;x<C;x++){const I=M[x],L=Array.isArray(I.value)?I.value:[I.value];for(let F=0,z=L.length;F<z;F++){const G=L[F],j=y(G),H=b%S,Q=H%j.boundary,ae=H+Q;b+=Q,ae!==0&&S-ae<j.storage&&(b+=S-ae),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=j.storage}}}const E=b%S;return E>0&&(b+=S-E),v.__size=b,v.__cache={},this}function y(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class Oy{constructor(e={}){const{canvas:t=lp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=_i,this.toneMappingExposure=1;const b=this;let S=!1,E=0,T=0,R=null,M=-1,x=null;const C=new Qe,I=new Qe;let L=null;const F=new Pe(0);let z=0,G=t.width,j=t.height,H=1,Q=null,ae=null;const me=new Qe(0,0,G,j),Ae=new Qe(0,0,G,j);let Fe=!1;const Y=new hl;let te=!1,de=!1;this.transmissionResolutionScale=1;const oe=new Ce,Se=new Ce,Le=new w,N=new Qe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xe=!1;function Oe(){return R===null?H:1}let k=n;function qt(P,O){return t.getContext(P,O)}try{const P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Er}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),k===null){const O="webgl2";if(k=qt(O,P),k===null)throw qt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let We,je,Ee,ht,Te,D,A,V,K,ee,q,Me,ue,be,qe,re,ve,De,Ie,_e,Xe,He,lt,U;function le(){We=new Xv(k),We.init(),He=new Py(k,We),je=new Hv(k,We,e,He),Ee=new wy(k,We),je.reverseDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),ht=new Kv(k),Te=new py,D=new Ry(k,We,Ee,Te,je,He,ht),A=new Vv(b),V=new jv(b),K=new ig(k),lt=new Bv(k,K),ee=new Yv(k,K,ht,lt),q=new Jv(k,ee,K,ht),Ie=new Zv(k,je,D),re=new Gv(Te),Me=new fy(b,A,V,We,je,lt,re),ue=new Fy(b,Te),be=new gy,qe=new My(We),De=new Ov(b,A,V,Ee,q,f,c),ve=new Ey(b,q,je),U=new Uy(k,ht,je,Ee),_e=new zv(k,We,ht),Xe=new qv(k,We,ht),ht.programs=Me.programs,b.capabilities=je,b.extensions=We,b.properties=Te,b.renderLists=be,b.shadowMap=ve,b.state=Ee,b.info=ht}le();const X=new ky(b,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const P=We.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=We.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(G,j,!1))},this.getSize=function(P){return P.set(G,j)},this.setSize=function(P,O,$=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,j=O,t.width=Math.floor(P*H),t.height=Math.floor(O*H),$===!0&&(t.style.width=P+"px",t.style.height=O+"px"),this.setViewport(0,0,P,O)},this.getDrawingBufferSize=function(P){return P.set(G*H,j*H).floor()},this.setDrawingBufferSize=function(P,O,$){G=P,j=O,H=$,t.width=Math.floor(P*$),t.height=Math.floor(O*$),this.setViewport(0,0,P,O)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,O,$,W){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,O,$,W),Ee.viewport(C.copy(me).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(Ae)},this.setScissor=function(P,O,$,W){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,O,$,W),Ee.scissor(I.copy(Ae).multiplyScalar(H).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(P){Ee.setScissorTest(Fe=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(P=!0,O=!0,$=!0){let W=0;if(P){let B=!1;if(R!==null){const ie=R.texture.format;B=ie===sl||ie===il||ie===nl}if(B){const ie=R.texture.type,he=ie===ei||ie===zi||ie===gr||ie===Ds||ie===Qc||ie===el,ge=De.getClearColor(),ye=De.getClearAlpha(),ke=ge.r,Ne=ge.g,we=ge.b;he?(g[0]=ke,g[1]=Ne,g[2]=we,g[3]=ye,k.clearBufferuiv(k.COLOR,0,g)):(y[0]=ke,y[1]=Ne,y[2]=we,y[3]=ye,k.clearBufferiv(k.COLOR,0,y))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),De.dispose(),be.dispose(),qe.dispose(),Te.dispose(),A.dispose(),V.dispose(),q.dispose(),lt.dispose(),U.dispose(),Me.dispose(),X.dispose(),X.removeEventListener("sessionstart",Cl),X.removeEventListener("sessionend",Ll),Si.stop()};function Z(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=ht.autoReset,O=ve.enabled,$=ve.autoUpdate,W=ve.needsUpdate,B=ve.type;le(),ht.autoReset=P,ve.enabled=O,ve.autoUpdate=$,ve.needsUpdate=W,ve.type=B}function fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Be(P){const O=P.target;O.removeEventListener("dispose",Be),pt(O)}function pt(P){Ft(P),Te.remove(P)}function Ft(P){const O=Te.get(P).programs;O!==void 0&&(O.forEach(function($){Me.releaseProgram($)}),P.isShaderMaterial&&Me.releaseShaderCache(P))}this.renderBufferDirect=function(P,O,$,W,B,ie){O===null&&(O=ne);const he=B.isMesh&&B.matrixWorld.determinant()<0,ge=Zu(P,O,$,W,B);Ee.setMaterial(W,he);let ye=$.index,ke=1;if(W.wireframe===!0){if(ye=ee.getWireframeAttribute($),ye===void 0)return;ke=2}const Ne=$.drawRange,we=$.attributes.position;let Ke=Ne.start*ke,et=(Ne.start+Ne.count)*ke;ie!==null&&(Ke=Math.max(Ke,ie.start*ke),et=Math.min(et,(ie.start+ie.count)*ke)),ye!==null?(Ke=Math.max(Ke,0),et=Math.min(et,ye.count)):we!=null&&(Ke=Math.max(Ke,0),et=Math.min(et,we.count));const yt=et-Ke;if(yt<0||yt===1/0)return;lt.setup(B,W,ge,$,ye);let mt,Je=_e;if(ye!==null&&(mt=K.get(ye),Je=Xe,Je.setIndex(mt)),B.isMesh)W.wireframe===!0?(Ee.setLineWidth(W.wireframeLinewidth*Oe()),Je.setMode(k.LINES)):Je.setMode(k.TRIANGLES);else if(B.isLine){let Re=W.linewidth;Re===void 0&&(Re=1),Ee.setLineWidth(Re*Oe()),B.isLineSegments?Je.setMode(k.LINES):B.isLineLoop?Je.setMode(k.LINE_LOOP):Je.setMode(k.LINE_STRIP)}else B.isPoints?Je.setMode(k.POINTS):B.isSprite&&Je.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Je.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Je.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Re=B._multiDrawStarts,It=B._multiDrawCounts,tt=B._multiDrawCount,_n=ye?K.get(ye).bytesPerElement:1,$i=Te.get(W).currentProgram.getUniforms();for(let en=0;en<tt;en++)$i.setValue(k,"_gl_DrawID",en),Je.render(Re[en]/_n,It[en])}else if(B.isInstancedMesh)Je.renderInstances(Ke,yt,B.count);else if($.isInstancedBufferGeometry){const Re=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,Re);Je.renderInstances(Ke,yt,It)}else Je.render(Ke,yt)};function it(P,O,$){P.transparent===!0&&P.side===kt&&P.forceSinglePass===!1?(P.side=Ht,P.needsUpdate=!0,Pr(P,O,$),P.side=Rn,P.needsUpdate=!0,Pr(P,O,$),P.side=kt):Pr(P,O,$)}this.compile=function(P,O,$=null){$===null&&($=P),p=qe.get($),p.init(O),_.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),P!==$&&P.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const W=new Set;return P.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ie=B.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const ge=ie[he];it(ge,$,B),W.add(ge)}else it(ie,$,B),W.add(ie)}),_.pop(),p=null,W},this.compileAsync=function(P,O,$=null){const W=this.compile(P,O,$);return new Promise(B=>{function ie(){if(W.forEach(function(he){Te.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){B(P);return}setTimeout(ie,10)}We.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let vn=null;function Hn(P){vn&&vn(P)}function Cl(){Si.stop()}function Ll(){Si.start()}const Si=new Uu;Si.setAnimationLoop(Hn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(P){vn=P,X.setAnimationLoop(P),P===null?Si.stop():Si.start()},X.addEventListener("sessionstart",Cl),X.addEventListener("sessionend",Ll),this.render=function(P,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,O,R),p=qe.get(P,_.length),p.init(O),_.push(p),Se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Se),de=this.localClippingEnabled,te=re.init(this.clippingPlanes,de),m=be.get(P,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){const ie=b.xr.getDepthSensingMesh();ie!==null&&Xa(ie,O,-1/0,b.sortObjects)}Xa(P,O,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Q,ae),xe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,xe&&De.addToRenderList(m,P),this.info.render.frame++,te===!0&&re.beginShadows();const $=p.state.shadowsArray;ve.render($,P,O),te===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ie=O.cameras;if(B.length>0)for(let he=0,ge=ie.length;he<ge;he++){const ye=ie[he];Il(W,B,P,ye)}xe&&De.render(P);for(let he=0,ge=ie.length;he<ge;he++){const ye=ie[he];Dl(m,P,ye,ye.viewport)}}else B.length>0&&Il(W,B,P,O),xe&&De.render(P),Dl(m,P,O);R!==null&&T===0&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(b,P,O),lt.resetDefaultState(),M=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],te===!0&&re.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xa(P,O,$,W){if(P.visible===!1)return;if(P.layers.test(O.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(O);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){W&&N.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Se);const he=q.update(P),ge=P.material;ge.visible&&m.push(P,he,ge,$,N.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const he=q.update(P),ge=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),N.copy(P.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),N.copy(he.boundingSphere.center)),N.applyMatrix4(P.matrixWorld).applyMatrix4(Se)),Array.isArray(ge)){const ye=he.groups;for(let ke=0,Ne=ye.length;ke<Ne;ke++){const we=ye[ke],Ke=ge[we.materialIndex];Ke&&Ke.visible&&m.push(P,he,Ke,$,N.z,we)}}else ge.visible&&m.push(P,he,ge,$,N.z,null)}}const ie=P.children;for(let he=0,ge=ie.length;he<ge;he++)Xa(ie[he],O,$,W)}function Dl(P,O,$,W){const B=P.opaque,ie=P.transmissive,he=P.transparent;p.setupLightsView($),te===!0&&re.setGlobalState(b.clippingPlanes,$),W&&Ee.viewport(C.copy(W)),B.length>0&&Rr(B,O,$),ie.length>0&&Rr(ie,O,$),he.length>0&&Rr(he,O,$),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Il(P,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Hi(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Ar:ei,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ie=p.state.transmissionRenderTarget[W.id],he=W.viewport||C;ie.setSize(he.z*b.transmissionResolutionScale,he.w*b.transmissionResolutionScale);const ge=b.getRenderTarget();b.setRenderTarget(ie),b.getClearColor(F),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),xe&&De.render($);const ye=b.toneMapping;b.toneMapping=_i;const ke=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),te===!0&&re.setGlobalState(b.clippingPlanes,W),Rr(P,$,W),D.updateMultisampleRenderTarget(ie),D.updateRenderTargetMipmap(ie),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let we=0,Ke=O.length;we<Ke;we++){const et=O[we],yt=et.object,mt=et.geometry,Je=et.material,Re=et.group;if(Je.side===kt&&yt.layers.test(W.layers)){const It=Je.side;Je.side=Ht,Je.needsUpdate=!0,kl(yt,$,W,mt,Je,Re),Je.side=It,Je.needsUpdate=!0,Ne=!0}}Ne===!0&&(D.updateMultisampleRenderTarget(ie),D.updateRenderTargetMipmap(ie))}b.setRenderTarget(ge),b.setClearColor(F,z),ke!==void 0&&(W.viewport=ke),b.toneMapping=ye}function Rr(P,O,$){const W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ie=P.length;B<ie;B++){const he=P[B],ge=he.object,ye=he.geometry,ke=W===null?he.material:W,Ne=he.group;ge.layers.test($.layers)&&kl(ge,O,$,ye,ke,Ne)}}function kl(P,O,$,W,B,ie){P.onBeforeRender(b,O,$,W,B,ie),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),B.onBeforeRender(b,O,$,W,P,ie),B.transparent===!0&&B.side===kt&&B.forceSinglePass===!1?(B.side=Ht,B.needsUpdate=!0,b.renderBufferDirect($,O,W,B,P,ie),B.side=Rn,B.needsUpdate=!0,b.renderBufferDirect($,O,W,B,P,ie),B.side=kt):b.renderBufferDirect($,O,W,B,P,ie),P.onAfterRender(b,O,$,W,B,ie)}function Pr(P,O,$){O.isScene!==!0&&(O=ne);const W=Te.get(P),B=p.state.lights,ie=p.state.shadowsArray,he=B.state.version,ge=Me.getParameters(P,B.state,ie,O,$),ye=Me.getProgramCacheKey(ge);let ke=W.programs;W.environment=P.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(P.isMeshStandardMaterial?V:A).get(P.envMap||W.environment),W.envMapRotation=W.environment!==null&&P.envMap===null?O.environmentRotation:P.envMapRotation,ke===void 0&&(P.addEventListener("dispose",Be),ke=new Map,W.programs=ke);let Ne=ke.get(ye);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===he)return Fl(P,ge),Ne}else ge.uniforms=Me.getUniforms(P),P.onBeforeCompile(ge,b),Ne=Me.acquireProgram(ge,ye),ke.set(ye,Ne),W.uniforms=ge.uniforms;const we=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(we.clippingPlanes=re.uniform),Fl(P,ge),W.needsLights=Qu(P),W.lightsStateVersion=he,W.needsLights&&(we.ambientLightColor.value=B.state.ambient,we.lightProbe.value=B.state.probe,we.directionalLights.value=B.state.directional,we.directionalLightShadows.value=B.state.directionalShadow,we.spotLights.value=B.state.spot,we.spotLightShadows.value=B.state.spotShadow,we.rectAreaLights.value=B.state.rectArea,we.ltc_1.value=B.state.rectAreaLTC1,we.ltc_2.value=B.state.rectAreaLTC2,we.pointLights.value=B.state.point,we.pointLightShadows.value=B.state.pointShadow,we.hemisphereLights.value=B.state.hemi,we.directionalShadowMap.value=B.state.directionalShadowMap,we.directionalShadowMatrix.value=B.state.directionalShadowMatrix,we.spotShadowMap.value=B.state.spotShadowMap,we.spotLightMatrix.value=B.state.spotLightMatrix,we.spotLightMap.value=B.state.spotLightMap,we.pointShadowMap.value=B.state.pointShadowMap,we.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function Nl(P){if(P.uniformsList===null){const O=P.currentProgram.getUniforms();P.uniformsList=Ca.seqWithValue(O.seq,P.uniforms)}return P.uniformsList}function Fl(P,O){const $=Te.get(P);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Zu(P,O,$,W,B){O.isScene!==!0&&(O=ne),D.resetTextureUnits();const ie=O.fog,he=W.isMeshStandardMaterial?O.environment:null,ge=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xt,ye=(W.isMeshStandardMaterial?V:A).get(W.envMap||he),ke=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ne=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),we=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,et=!!$.morphAttributes.color;let yt=_i;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=b.toneMapping);const mt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Je=mt!==void 0?mt.length:0,Re=Te.get(W),It=p.state.lights;if(te===!0&&(de===!0||P!==x)){const Gt=P===x&&W.id===M;re.setState(W,P,Gt)}let tt=!1;W.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==It.state.version||Re.outputColorSpace!==ge||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==ye||W.fog===!0&&Re.fog!==ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==ke||Re.vertexTangents!==Ne||Re.morphTargets!==we||Re.morphNormals!==Ke||Re.morphColors!==et||Re.toneMapping!==yt||Re.morphTargetsCount!==Je)&&(tt=!0):(tt=!0,Re.__version=W.version);let _n=Re.currentProgram;tt===!0&&(_n=Pr(W,O,B));let $i=!1,en=!1,$s=!1;const dt=_n.getUniforms(),on=Re.uniforms;if(Ee.useProgram(_n.program)&&($i=!0,en=!0,$s=!0),W.id!==M&&(M=W.id,en=!0),$i||x!==P){Ee.buffers.depth.getReversed()?(oe.copy(P.projectionMatrix),dp(oe),up(oe),dt.setValue(k,"projectionMatrix",oe)):dt.setValue(k,"projectionMatrix",P.projectionMatrix),dt.setValue(k,"viewMatrix",P.matrixWorldInverse);const Kt=dt.map.cameraPosition;Kt!==void 0&&Kt.setValue(k,Le.setFromMatrixPosition(P.matrixWorld)),je.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,en=!0,$s=!0)}if(B.isSkinnedMesh){dt.setOptional(k,B,"bindMatrix"),dt.setOptional(k,B,"bindMatrixInverse");const Gt=B.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),dt.setValue(k,"boneTexture",Gt.boneTexture,D))}B.isBatchedMesh&&(dt.setOptional(k,B,"batchingTexture"),dt.setValue(k,"batchingTexture",B._matricesTexture,D),dt.setOptional(k,B,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",B._indirectTexture,D),dt.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",B._colorsTexture,D));const cn=$.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Ie.update(B,$,_n),(en||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,dt.setValue(k,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(on.envMap.value=ye,on.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),en&&(dt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Re.needsLights&&Ju(on,$s),ie&&W.fog===!0&&ue.refreshFogUniforms(on,ie),ue.refreshMaterialUniforms(on,W,H,j,p.state.transmissionRenderTarget[P.id]),Ca.upload(k,Nl(Re),on,D)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ca.upload(k,Nl(Re),on,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(k,"center",B.center),dt.setValue(k,"modelViewMatrix",B.modelViewMatrix),dt.setValue(k,"normalMatrix",B.normalMatrix),dt.setValue(k,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Gt=W.uniformsGroups;for(let Kt=0,Ya=Gt.length;Kt<Ya;Kt++){const Ti=Gt[Kt];U.update(Ti,_n),U.bind(Ti,_n)}}return _n}function Ju(P,O){P.ambientLightColor.needsUpdate=O,P.lightProbe.needsUpdate=O,P.directionalLights.needsUpdate=O,P.directionalLightShadows.needsUpdate=O,P.pointLights.needsUpdate=O,P.pointLightShadows.needsUpdate=O,P.spotLights.needsUpdate=O,P.spotLightShadows.needsUpdate=O,P.rectAreaLights.needsUpdate=O,P.hemisphereLights.needsUpdate=O}function Qu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,O,$){Te.get(P.texture).__webglTexture=O,Te.get(P.depthTexture).__webglTexture=$;const W=Te.get(P);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=$===void 0,W.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,O){const $=Te.get(P);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0};const ef=k.createFramebuffer();this.setRenderTarget=function(P,O=0,$=0){R=P,E=O,T=$;let W=!0,B=null,ie=!1,he=!1;if(P){const ye=Te.get(P);if(ye.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(k.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(ye.__hasExternalTextures)D.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const we=P.depthTexture;if(ye.__boundDepthTexture!==we){if(we!==null&&Te.has(we)&&(P.width!==we.image.width||P.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const ke=P.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(he=!0);const Ne=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?B=Ne[O][$]:B=Ne[O],ie=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?B=Te.get(P).__webglMultisampledFramebuffer:Array.isArray(Ne)?B=Ne[$]:B=Ne,C.copy(P.viewport),I.copy(P.scissor),L=P.scissorTest}else C.copy(me).multiplyScalar(H).floor(),I.copy(Ae).multiplyScalar(H).floor(),L=Fe;if($!==0&&(B=ef),Ee.bindFramebuffer(k.FRAMEBUFFER,B)&&W&&Ee.drawBuffers(P,B),Ee.viewport(C),Ee.scissor(I),Ee.setScissorTest(L),ie){const ye=Te.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ye.__webglTexture,$)}else if(he){const ye=Te.get(P.texture),ke=O;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ye.__webglTexture,$,ke)}else if(P!==null&&$!==0){const ye=Te.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,$)}M=-1},this.readRenderTargetPixels=function(P,O,$,W,B,ie,he){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){Ee.bindFramebuffer(k.FRAMEBUFFER,ge);try{const ye=P.texture,ke=ye.format,Ne=ye.type;if(!je.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=P.width-W&&$>=0&&$<=P.height-B&&k.readPixels(O,$,W,B,He.convert(ke),He.convert(Ne),ie)}finally{const ye=R!==null?Te.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(P,O,$,W,B,ie,he){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){const ye=P.texture,ke=ye.format,Ne=ye.type;if(!je.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=P.width-W&&$>=0&&$<=P.height-B){Ee.bindFramebuffer(k.FRAMEBUFFER,ge);const we=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.bufferData(k.PIXEL_PACK_BUFFER,ie.byteLength,k.STREAM_READ),k.readPixels(O,$,W,B,He.convert(ke),He.convert(Ne),0);const Ke=R!==null?Te.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(k.FRAMEBUFFER,Ke);const et=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await hp(k,et,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,we),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ie),k.deleteBuffer(we),k.deleteSync(et),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,O=null,$=0){P.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,P=arguments[1]);const W=Math.pow(2,-$),B=Math.floor(P.image.width*W),ie=Math.floor(P.image.height*W),he=O!==null?O.x:0,ge=O!==null?O.y:0;D.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,he,ge,B,ie),Ee.unbindTexture()};const tf=k.createFramebuffer(),nf=k.createFramebuffer();this.copyTextureToTexture=function(P,O,$=null,W=null,B=0,ie=null){P.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1],O=arguments[2],ie=arguments[3]||0,$=null),ie===null&&(B!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=B,B=0):ie=0);let he,ge,ye,ke,Ne,we,Ke,et,yt;const mt=P.isCompressedTexture?P.mipmaps[ie]:P.image;if($!==null)he=$.max.x-$.min.x,ge=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Ne=$.min.y,we=$.isBox3?$.min.z:0;else{const cn=Math.pow(2,-B);he=Math.floor(mt.width*cn),ge=Math.floor(mt.height*cn),P.isDataArrayTexture?ye=mt.depth:P.isData3DTexture?ye=Math.floor(mt.depth*cn):ye=1,ke=0,Ne=0,we=0}W!==null?(Ke=W.x,et=W.y,yt=W.z):(Ke=0,et=0,yt=0);const Je=He.convert(O.format),Re=He.convert(O.type);let It;O.isData3DTexture?(D.setTexture3D(O,0),It=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),It=k.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),It=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const tt=k.getParameter(k.UNPACK_ROW_LENGTH),_n=k.getParameter(k.UNPACK_IMAGE_HEIGHT),$i=k.getParameter(k.UNPACK_SKIP_PIXELS),en=k.getParameter(k.UNPACK_SKIP_ROWS),$s=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ne),k.pixelStorei(k.UNPACK_SKIP_IMAGES,we);const dt=P.isDataArrayTexture||P.isData3DTexture,on=O.isDataArrayTexture||O.isData3DTexture;if(P.isDepthTexture){const cn=Te.get(P),Gt=Te.get(O),Kt=Te.get(cn.__renderTarget),Ya=Te.get(Gt.__renderTarget);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let Ti=0;Ti<ye;Ti++)dt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,B,we+Ti),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,ie,yt+Ti)),k.blitFramebuffer(ke,Ne,he,ge,Ke,et,he,ge,k.DEPTH_BUFFER_BIT,k.NEAREST);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||P.isRenderTargetTexture||Te.has(P)){const cn=Te.get(P),Gt=Te.get(O);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,tf),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,nf);for(let Kt=0;Kt<ye;Kt++)dt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,B,we+Kt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,B),on?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.__webglTexture,ie,yt+Kt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Gt.__webglTexture,ie),B!==0?k.blitFramebuffer(ke,Ne,he,ge,Ke,et,he,ge,k.COLOR_BUFFER_BIT,k.NEAREST):on?k.copyTexSubImage3D(It,ie,Ke,et,yt+Kt,ke,Ne,he,ge):k.copyTexSubImage2D(It,ie,Ke,et,ke,Ne,he,ge);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else on?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(It,ie,Ke,et,yt,he,ge,ye,Je,Re,mt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(It,ie,Ke,et,yt,he,ge,ye,Je,mt.data):k.texSubImage3D(It,ie,Ke,et,yt,he,ge,ye,Je,Re,mt):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ie,Ke,et,he,ge,Je,Re,mt.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ie,Ke,et,mt.width,mt.height,Je,mt.data):k.texSubImage2D(k.TEXTURE_2D,ie,Ke,et,he,ge,Je,Re,mt);k.pixelStorei(k.UNPACK_ROW_LENGTH,tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_n),k.pixelStorei(k.UNPACK_SKIP_PIXELS,$i),k.pixelStorei(k.UNPACK_SKIP_ROWS,en),k.pixelStorei(k.UNPACK_SKIP_IMAGES,$s),ie===0&&O.generateMipmaps&&k.generateMipmap(It),Ee.unbindTexture()},this.copyTextureToTexture3D=function(P,O,$=null,W=null,B=0){return P.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,W=arguments[1]||null,P=arguments[2],O=arguments[3],B=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,O,$,W,B)},this.initRenderTarget=function(P){Te.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),Ee.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Ee.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const ld={type:"change"},Ml={type:"start"},Gu={type:"end"},ca=new Mi,hd=new Dn,By=Math.cos(70*fi.DEG2RAD),St=new w,Zt=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Do=1e-6;class zy extends tg{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new Fn,this._lastTargetPosition=new w,this._quat=new Fn().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Uh,this._sphericalDelta=new Uh,this._scale=1,this._panOffset=new w,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new w,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gy.bind(this),this._onPointerDown=Hy.bind(this),this._onPointerUp=Vy.bind(this),this._onContextMenu=Ky.bind(this),this._onMouseWheel=jy.bind(this),this._onKeyDown=Xy.bind(this),this._onTouchStart=Yy.bind(this),this._onTouchMove=qy.bind(this),this._onMouseDown=$y.bind(this),this._onMouseMove=Wy.bind(this),this._interceptControlDown=Zy.bind(this),this._interceptControlUp=Jy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ld),this.update(),this.state=ct.NONE}update(e=null){const t=this.object.position;St.copy(t).sub(this.target),St.applyQuaternion(this._quat),this._spherical.setFromVector3(St),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),i<-Math.PI?i+=Zt:i>Math.PI&&(i-=Zt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(St.setFromSpherical(this._spherical),St.applyQuaternion(this._quatInverse),t.copy(this.target).add(St),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=St.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=St.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ca.origin.copy(this.object.position),ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ca.direction))<By?this.object.lookAt(this.target):(hd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ca.intersectPlane(hd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Do||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Do||this._lastTargetPosition.distanceToSquared(this.target)>Do?(this.dispatchEvent(ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){St.setFromMatrixColumn(t,0),St.multiplyScalar(-e),this._panOffset.add(St)}_panUp(e,t){this.screenSpacePanning===!0?St.setFromMatrixColumn(t,1):(St.setFromMatrixColumn(t,0),St.crossVectors(this.object.up,St)),St.multiplyScalar(e),this._panOffset.add(St)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;St.copy(i).sub(this.target);let s=St.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Hy(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function Gy(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Vy(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gu),this.state=ct.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $y(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=ct.DOLLY;break;case Ms.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=ct.ROTATE}break;case Ms.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Ml)}function Wy(r){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function jy(r){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(r.preventDefault(),this.dispatchEvent(Ml),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Gu))}function Xy(r){this.enabled!==!1&&this._handleKeyDown(r)}function Yy(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=ct.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=ct.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Ml)}function qy(r){switch(this._trackPointer(r),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=ct.NONE}}function Ky(r){this.enabled!==!1&&r.preventDefault()}function Zy(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jy(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dd(r,e){if(e===Ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Lc||e===ou){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Lc)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class Qy extends Gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new vx(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=pr.extractUrlBase(e);a=pr.resolveURL(l,this.path)}else a=pr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Nu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vu){try{a[Ve.KHR_BINARY_GLTF]=new _x(e)}catch(d){i&&i(d);return}s=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Dx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:a[d]=new nx;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[d]=new yx(s,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[d]=new xx;break;case Ve.KHR_MESH_QUANTIZATION:a[d]=new Mx;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function ex(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tx{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Pe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Xt);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Uc(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fu(h),l.distance=d;break;case"spot":l=new zm(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class nx{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){const i=[];e.color=new Pe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(i)}}class ix{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class sx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(s)}}class rx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class ax{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class ox{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Pt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class cx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class lx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(o[0],o[1],o[2],Xt),Promise.all(s)}}class hx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class dx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(o[0],o[1],o[2],Xt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Pt)),Promise.all(s)}}class ux{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class fx{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class px{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class mx{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class gx{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class bx{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class vx{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==dn.TRIANGLES&&l.mode!==dn.TRIANGLE_STRIP&&l.mode!==dn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const g of d){const y=new Ce,m=new w,p=new Fn,v=new w(1,1,1),_=new zp(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&v.fromBufferAttribute(c.SCALE,b),_.setMatrixAt(b,y.compose(m,p,v));for(const b in c)if(b==="_COLOR_0"){const S=c[b];_.instanceColor=new Ic(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);ut.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vu="glTF",Qs=12,ud={JSON:1313821514,BIN:5130562};class _x{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qs,s=new DataView(e,Qs);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const c=s.getUint32(a,!0);if(a+=4,c===ud.JSON){const l=new Uint8Array(e,Qs+a,o);this.content=n.decode(l)}else if(c===ud.BIN){const l=Qs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const d=Hc[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Hc[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=As[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},o,l,Xt,u)})})}}class xx{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Mx{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}}class $u extends wr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,y=g-l,m=-2*f+3*u,p=f-u,v=1-m,_=p-u+d;for(let b=0;b!==o;b++){const S=a[y+b+o],E=a[y+b+c]*h,T=a[g+b+o],R=a[g+b]*h;s[b]=v*S+_*E+m*T+p*R}return s}}const Sx=new Fn;class Tx extends $u{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return Sx.fromArray(s).normalize().toArray(s),s}}const dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fd={9728:jt,9729:rn,9984:Zd,9985:Ta,9986:ar,9987:Zn},pd={33071:pi,33648:Ia,10497:Ls},Io={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ex={CUBICSPLINE:void 0,LINEAR:vr,STEP:br},ko={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ax(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new xi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),r.DefaultMaterial}function Li(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function wx(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Rx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Px(r){let e;const t=r.extensions&&r.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+No(t.attributes):e=r.indices+":"+No(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+No(r.targets[n]);return e}function No(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Gc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Lx=new Ce;class Dx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ex,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Um(this.options.manager):this.textureLoader=new Vm(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Li(s,o,i),qn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(pr.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Io[i.type],o=As[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new bt(l,a,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],c=Io[i.type],l=As[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let y,m;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=t.cache.get(v);_||(y=new l(o,p*f,i.count*f/h),_=new Np(y,f/h),t.cache.add(v,_)),m=new cl(_,c,u%f/h,g)}else o===null?y=new l(i.count*c):y=new l(o,u,i.count*c),m=new bt(y,c,g);if(i.sparse!==void 0){const p=Io.SCALAR,v=As[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new v(a[1],_,i.sparse.count*p),E=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=S.length;T<R;T++){const M=S[T];if(m.setX(M,E[T*c]),c>=2&&m.setY(M,E[T*c+1]),c>=3&&m.setZ(M,E[T*c+2]),c>=4&&m.setW(M,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(s.samplers||{})[a.sampler]||{};return h.magFilter=fd[u.magFilter]||rn,h.minFilter=fd[u.minFilter]||Zn,h.wrapS=pd[u.wrapS]||Ls,h.wrapT=pd[u.wrapT]||Ls,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(y){const m=new Dt(y);m.needsUpdate=!0,u(m)}),t.load(pr.resolveURL(d,s.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),qn(d,a),d.userData.mimeType=a.mimeType||Cx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ve.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(a);a=s.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Su,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new yr,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xi}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},c=s.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){const d=i[Ve.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Xt),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Pt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=kt);const h=s.alphaMode||ko.OPAQUE;if(h===ko.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ko.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==fn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new se(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==fn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==fn){const d=s.emissiveFactor;o.emissive=new Pe().setRGB(d[0],d[1],d[2],Xt)}return s.emissiveTexture!==void 0&&a!==fn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(l).then(function(){const d=new a(o);return s.name&&(d.name=s.name),qn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Li(i,d,s),d})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return md(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=Px(l),d=i[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=md(new nt,l,t),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?Ax(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const y=h[f],m=a[f];let p;const v=l[f];if(m.mode===dn.TRIANGLES||m.mode===dn.TRIANGLE_STRIP||m.mode===dn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Up(y,v):new Ze(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===dn.TRIANGLE_STRIP?p.geometry=dd(p.geometry,ou):m.mode===dn.TRIANGLE_FAN&&(p.geometry=dd(p.geometry,Lc));else if(m.mode===dn.LINES)p=new Mu(y,v);else if(m.mode===dn.LINE_STRIP)p=new Qt(y,v);else if(m.mode===dn.LINE_LOOP)p=new Vp(y,v);else if(m.mode===dn.POINTS)p=new $p(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Rx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),qn(p,s),m.extensions&&Li(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Li(i,d[0],s),d[0];const u=new kn;s.extensions&&Li(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(fi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){o.push(d);const u=new Ce;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ll(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],g=i.samplers[f.sampler],y=f.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let v=0,_=u.length;v<_;v++){const b=u[v],S=f[v],E=g[v],T=y[v],R=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const M=n._createAnimationTracks(b,S,E,T,R);if(M)for(let x=0;x<M.length;x++)p.push(M[x])}return new Cm(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Lx)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new yu:l.length>1?h=new kn:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=a),qn(h,s),s.extensions&&Li(n,h,s),s.matrix!==void 0){const d=new Ce;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new kn;n.name&&(s.name=i.createUniqueName(n.name)),qn(s,n),n.extensions&&Li(t,s,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Nn||u instanceof Dt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,c=[];li[s.path]===li.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(li[s.path]){case li.weights:l=Fs;break;case li.rotation:l=Us;break;case li.position:case li.scale:l=Os;break;default:switch(n.itemSize){case 1:l=Fs;break;case 2:case 3:default:l=Os;break}break}const h=i.interpolation!==void 0?Ex[i.interpolation]:vr,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+li[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Gc(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Us?Tx:$u;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ix(r,e,t){const n=e.attributes,i=new $e;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),o.normalized){const h=Gc(As[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new w,c=new w;for(let l=0,h=s.length;l<h;l++){const d=s[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const y=Gc(As[u.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Un;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function md(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(const a in n){const o=Hc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ye.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),qn(r,e),Ix(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?wx(r,e.targets,t):r})}var kx=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:r,s,a=WebAssembly.instantiate(o(i),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var b=p.charCodeAt(_);v[_]=b>96?b-97:b>64?b-39:b+4}for(var S=0,_=0;_<p.length;++_)v[S++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,S)}function c(p,v,_,b,S,E){var T=s.exports.sbrk,R=_+3&-4,M=T(R*b),x=T(S.length),C=new Uint8Array(s.exports.memory.buffer);C.set(S,x);var I=p(M,_,b,x,S.length);if(I==0&&E&&E(M,R,b),v.set(C.subarray(M,M+_*b)),T(M-T(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var b=_.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function g(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(_),S=0;S<p;++S)d[S]=f(b);URL.revokeObjectURL(b)}function y(p,v,_,b,S){for(var E=d[0],T=1;T<d.length;++T)d[T].pending<E.pending&&(E=d[T]);return new Promise(function(R,M){var x=new Uint8Array(_),C=u++;E.pending+=p,E.requests[C]={resolve:R,reject:M},E.object.postMessage({id:C,count:p,size:v,source:x,mode:b,filter:S},[x.buffer])})}function m(p){a.then(function(){var v=p.data;try{var _=new Uint8Array(v.count*v.size);c(s.exports[v.mode],_,v.count,v.size,v.source,s.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(b){self.postMessage({id:v.id,count:v.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,_,b,S){c(s.exports.meshopt_decodeVertexBuffer,p,v,_,b,s.exports[l[S]])},decodeIndexBuffer:function(p,v,_,b){c(s.exports.meshopt_decodeIndexBuffer,p,v,_,b)},decodeIndexSequence:function(p,v,_,b){c(s.exports.meshopt_decodeIndexSequence,p,v,_,b)},decodeGltfBuffer:function(p,v,_,b,S,E){c(s.exports[h[S]],p,v,_,b,s.exports[l[E]])},decodeGltfBufferAsync:function(p,v,_,b,S){return d.length>0?y(p,v,_,h[b],l[S]):a.then(function(){var E=new Uint8Array(p*v);return c(s.exports[h[b]],E,p,v,_,s.exports[l[S]]),E})}}})();class Nx extends _u{constructor(){super();const e=new Bs;e.deleteAttribute("uv");const t=new xi({side:Ht}),n=new xi,i=new Fu(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new Ze(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Ze(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Ze(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new Ze(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Ze(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Ze(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Ze(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Ze(e,as(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new Ze(e,as(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Ze(e,as(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const y=new Ze(e,as(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);const m=new Ze(e,as(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Ze(e,as(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function as(r){const e=new fn;return e.color.setScalar(r),e}const Vc=[{id:"diag_ne",labelKey:"cam_diag_ne",group:"overview",positionIfc:[15,36,38],targetIfc:[38,-21,3],fov:45},{id:"top",labelKey:"cam_top",group:"overview",positionIfc:[38,-21.2,92],targetIfc:[38,-21,0],fov:42},{id:"diag_sw",labelKey:"cam_diag_sw",group:"overview",positionIfc:[62,-76,38],targetIfc:[38,-21,3],fov:45},{id:"facade_north",labelKey:"cam_facade_north",group:"facades",positionIfc:[50,-27,4.5],targetIfc:[17.5,-10.5,5.5],fov:52},{id:"facade_south",labelKey:"cam_facade_south",group:"facades",positionIfc:[25,-14.5,4.5],targetIfc:[58,-31,5],fov:52},{id:"facade_west",labelKey:"cam_facade_west",group:"facades",positionIfc:[46.5,-5,4.5],targetIfc:[24.5,-45.5,4.5],fov:50},{id:"facade_east",labelKey:"cam_facade_east",group:"facades",positionIfc:[29.5,-36.5,4.5],targetIfc:[51.5,4.5,4.5],fov:50},{id:"eye_porphyry",labelKey:"cam_eye_porphyry",group:"eyelevel",positionIfc:[55.2,-29.6,-.25],targetIfc:[22,-12.8,3.4],fov:56},{id:"eye_portico",labelKey:"cam_eye_portico",group:"eyelevel",positionIfc:[14.4,-23.4,-.05],targetIfc:[9.4,-34.2,3.2],fov:58},{id:"detail_mainportal",labelKey:"cam_detail_mainportal",group:"details",positionIfc:[33.4,-18.5,3.6],targetIfc:[16.7,-9.95,5.5],fov:52},{id:"detail_fountain",labelKey:"cam_detail_fountain",group:"details",positionIfc:[44.8,-14.5,.35],targetIfc:[37.92,-20.68,-.68],fov:38},{id:"detail_dome05",labelKey:"cam_detail_dome05",group:"details",positionIfc:[22.8,-13,2.2],targetIfc:[19.6,-11.4,13.8],fov:60},{id:"detail_c08_pilot",labelKey:"cam_detail_c08_pilot",group:"details",positionIfc:[37.2,-9.8,2.1],targetIfc:[27.84,-4.6,2.05],fov:44}],Fx=4.9,Ux=-57.3,Ox=-2.24,Wu="Ziyaretçi Yerel Kartezyen (0,0,0: Avlu GB Zemin Ref. • +X Doğu/Yatay, +Y Kuzey/Yatay, +Z Yukarı • 1:1 m yaklaşık ölçek)",ju="Gösterilen koordinatlar ve ölçüler ziyaretçi modeline ait yaklaşık yerel değerlerdir; hassas mühendislik ölçümü amacıyla kullanılamaz.";function Bt(r){return new w(r[0],r[2],-r[1])}function En(r){return[r.x,-r.z,r.y]}const Bx=64.1,gd=Bx*Math.PI/180;function zx(r,e,t){const n=Math.cos(gd),i=Math.sin(gd),s=r*n+e*i,a=-r*i+e*n;return[s,a,t]}function La(r){return[r.x-Fx,-r.z-Ux,r.y-Ox]}function bd(r){return`X:${r[0].toFixed(2)} Y:${r[1].toFixed(2)} Z:${r[2].toFixed(2)} m`}function gi(r,e){const t=e[0]-r[0],n=e[1]-r[1],i=e[2]-r[2];return Math.sqrt(t*t+n*n+i*i)}function Bi(r,e){const t=e[0]-r[0],n=e[1]-r[1];return Math.sqrt(t*t+n*n)}function Hx(r,e){const t=e[2]-r[2],n=Math.abs(t),i=Bi(r,e),s=i>1e-6?Math.atan2(n,i)*180/Math.PI:90;return{deltaZ:t,absDeltaZ:n,horizontalDist:i,slopeDeg:s}}function vd(r){const e=[];let t=0,n=0;for(let i=0;i+1<r.length;i++){const s=gi(r[i],r[i+1]),a=Bi(r[i],r[i+1]);e.push(s),t+=s,n+=a}return{total3D:t,totalHorizontal:n,segments3D:e}}function _d(r){if(r.length<3)return{areaM2:0,perimeterHorizontalM:0,perimeter3DM:0};let e=0,t=0,n=0;const i=r.length;for(let s=0;s<i;s++){const a=r[s],o=r[(s+1)%i];e+=a[0]*o[1]-o[0]*a[1],t+=Bi(a,o),n+=gi(a,o)}return{areaM2:Math.abs(e)*.5,perimeterHorizontalM:t,perimeter3DM:n}}function yd(r,e,t){const n=r[0]-e[0],i=r[1]-e[1],s=r[2]-e[2],a=t[0]-e[0],o=t[1]-e[1],c=t[2]-e[2],l=Math.sqrt(n*n+i*i+s*s),h=Math.sqrt(a*a+o*o+c*c);if(l<1e-8||h<1e-8)return{angleDeg:0,supplementaryDeg:180};const d=Math.max(-1,Math.min(1,(n*a+i*o+s*c)/(l*h))),u=Math.acos(d)*180/Math.PI;return{angleDeg:u,supplementaryDeg:180-u}}function Gx(r,e,t,n,i=.14,s=.08){const a=[e,t,n];let o=1/0,c=r;for(const u of a){const f=gi(r,u);f<o&&(o=f,c=u)}if(o<=i)return{point:[c[0],c[1],c[2]],snapKind:"vertex",snapDistanceM:o};const l=[[e,t],[t,n],[n,e]];let h=1/0,d=r;for(const[u,f]of l){const g=f[0]-u[0],y=f[1]-u[1],m=f[2]-u[2],p=g*g+y*y+m*m;if(p<1e-10)continue;const v=Math.max(0,Math.min(1,((r[0]-u[0])*g+(r[1]-u[1])*y+(r[2]-u[2])*m)/p)),_=[u[0]+g*v,u[1]+y*v,u[2]+m*v],b=gi(r,_);b<h&&(h=b,d=_)}return h<=s?{point:d,snapKind:"edge",snapDistanceM:h}:{point:[r[0],r[1],r[2]],snapKind:"surface",snapDistanceM:0}}function Xu(r){switch(r){case"point":return"Yerel Nokta (X,Y,Z)";case"distance3d":return"3B Mesafe";case"distanceH":return"Yatay Mesafe";case"elevation":return"Yükseklik / Kot Farkı";case"polyline":return"Çoklu Uzunluk";case"area":return"Yatay Alan & Çevre";case"angle":return"Üç Nokta Açı"}}function ws(r){switch(r){case"vertex":return"Köşe";case"edge":return"Kenar";case"surface":return"Yüzey"}}class Vx{scene;labelHost;cb;rootGroup=new kn;draftGroup=new kn;previewMarker;previewLine;draftLabelEl;activeMode=null;snapEnabled=!0;excludeOverlays=!0;draftPoints=[];records=[];visuals=new Map;seqCounter=1;tmpV0=new w;tmpV1=new w;tmpV2=new w;tmpProj=new w;tmpNorm=new w;pointSphereGeom=new gl(.055,14,12);matSurface=new fn({color:14240555});matVertex=new fn({color:15113984});matEdge=new fn({color:952970});matLinePrimary=new yr({color:14240555});matLineGuide=new yr({color:2060210});matAreaFill=new fn({color:2060210,transparent:!0,opacity:.26,side:kt,depthWrite:!1});constructor(e,t,n={}){this.scene=e,this.cb=n,this.rootGroup.name="__VisitorMeasurements__",this.rootGroup.add(this.draftGroup),this.scene.add(this.rootGroup),this.labelHost=document.createElement("div"),this.labelHost.className="meas-label-host",t.appendChild(this.labelHost),this.previewMarker=new Ze(new pl(.075,0),this.matVertex),this.previewMarker.visible=!1,this.rootGroup.add(this.previewMarker);const i=new nt().setFromPoints([new w,new w]);this.previewLine=new Qt(i,this.matLineGuide),this.previewLine.visible=!1,this.previewLine.frustumCulled=!1,this.rootGroup.add(this.previewLine),this.draftLabelEl=document.createElement("div"),this.draftLabelEl.className="meas-label meas-label-draft hidden",this.labelHost.appendChild(this.draftLabelEl)}setMode(e){this.activeMode=e,this.clearDraft(),this.hidePreview(),this.cb.onStateChange?.()}getMode(){return this.activeMode}isActive(){return this.activeMode!==null}setSnapEnabled(e){this.snapEnabled=e,this.cb.onStateChange?.()}isSnapEnabled(){return this.snapEnabled}setExcludeOverlays(e){this.excludeOverlays=e,this.cb.onStateChange?.()}isExcludeOverlays(){return this.excludeOverlays}getRecords(){return this.records}getDraftPointCount(){return this.draftPoints.length}resolveHitFromIntersections(e,t,n,i){for(const s of e){if(!t(s.object)||this.isMeasurementObject(s.object))continue;const a=i.get(s.object);if(a&&this.excludeOverlays)continue;const c=n.get(s.object)??null??a??(s.object.name||null),l=s.point.clone();let h="surface";const d=new w(0,1,0);if(s.face&&d.copy(s.face.normal).transformDirection(s.object.matrixWorld).normalize(),this.snapEnabled&&s.face&&s.object.isMesh){const u=s.object,f=u.geometry.getAttribute("position");if(f){this.tmpV0.fromBufferAttribute(f,s.face.a).applyMatrix4(u.matrixWorld),this.tmpV1.fromBufferAttribute(f,s.face.b).applyMatrix4(u.matrixWorld),this.tmpV2.fromBufferAttribute(f,s.face.c).applyMatrix4(u.matrixWorld);const g=Gx([l.x,l.y,l.z],[this.tmpV0.x,this.tmpV0.y,this.tmpV0.z],[this.tmpV1.x,this.tmpV1.y,this.tmpV1.z],[this.tmpV2.x,this.tmpV2.y,this.tmpV2.z]);l.set(g.point[0],g.point[1],g.point[2]),h=g.snapKind}}return{pointGlb:l,pointLocal:La(l),normalGlb:d,snapKind:h,elementName:c}}return null}updatePreview(e,t,n,i){if(this.cb.onHoverSnap?.(e),!this.activeMode||!e){this.hidePreview();return}if(this.previewMarker.visible=!0,this.previewMarker.position.copy(e.pointGlb).addScaledVector(e.normalGlb,.012),this.previewMarker.material=e.snapKind==="vertex"?this.matVertex:e.snapKind==="edge"?this.matEdge:this.matSurface,this.draftPoints.length>0){const s=this.draftPoints[this.draftPoints.length-1],a=new w(s.glb[0],s.glb[1],s.glb[2]),o=e.pointGlb,c=this.previewLine.geometry.getAttribute("position");c.setXYZ(0,a.x,a.y,a.z),c.setXYZ(1,o.x,o.y,o.z),c.needsUpdate=!0,this.previewLine.visible=!0;const l=a.clone().add(o).multiplyScalar(.5),h=this.formatLivePreview(s.local,e.pointLocal,e.snapKind);this.positionLabel(this.draftLabelEl,l,h,t,n,i)}else{this.previewLine.visible=!1;const s=ws(e.snapKind),a=e.pointLocal,o=`${s}: ~X:${a[0].toFixed(2)} Y:${a[1].toFixed(2)} Z:${a[2].toFixed(2)} m`;this.positionLabel(this.draftLabelEl,e.pointGlb,o,t,n,i)}}formatLivePreview(e,t,n){const i=ws(n);switch(this.activeMode){case"distance3d":return`${i} • ~3B: ${gi(e,t).toFixed(2)} m`;case"distanceH":return`${i} • ~Yatay: ${Bi(e,t).toFixed(2)} m`;case"elevation":{const s=t[2]-e[2];return`${i} • ~ΔZ: ${s>=0?"+":""}${s.toFixed(2)} m`}case"polyline":{const s=[...this.draftPoints.map(a=>a.local),t];return`${i} • ~Toplam: ${vd(s).total3D.toFixed(2)} m`}case"area":{const s=[...this.draftPoints.map(a=>a.local),t];if(s.length>=3){const a=_d(s);return`${i} • ~Alan: ${a.areaM2.toFixed(2)} m²`}return`${i} • ~Kenar: ${Bi(e,t).toFixed(2)} m`}case"angle":{if(this.draftPoints.length===2){const s=yd(this.draftPoints[0].local,this.draftPoints[1].local,t);return`${i} • ~Açı: ${s.angleDeg.toFixed(1)}°`}return`${i} • ~Kenar: ${gi(e,t).toFixed(2)} m`}default:return`${i}`}}hidePreview(){this.previewMarker.visible=!1,this.previewLine.visible=!1,this.draftLabelEl.classList.add("hidden")}addPointFromHit(e){if(!this.activeMode)return null;const t={local:[e.pointLocal[0],e.pointLocal[1],e.pointLocal[2]],glb:[e.pointGlb.x,e.pointGlb.y,e.pointGlb.z],snapKind:e.snapKind,elementName:e.elementName};return this.addPoint(t)}addPoint(e){return this.activeMode?(this.draftPoints.push(e),this.rebuildDraftVisual(),this.activeMode==="point"&&this.draftPoints.length===1?this.finishActiveMeasurement():(this.activeMode==="distance3d"||this.activeMode==="distanceH"||this.activeMode==="elevation")&&this.draftPoints.length===2?this.finishActiveMeasurement():this.activeMode==="angle"&&this.draftPoints.length===3?this.finishActiveMeasurement():(this.cb.onStateChange?.(),null)):null}finishActiveMeasurement(){if(!this.activeMode)return null;const e=this.activeMode==="point"?1:this.activeMode==="area"||this.activeMode==="angle"?3:2;if(this.draftPoints.length<e)return null;const t=[...this.draftPoints],n=t.map(d=>d.local),i=`M${String(this.seqCounter++).padStart(2,"0")}`,s=Xu(this.activeMode);let a=0,o="m",c="",l="";if(this.activeMode==="point"){const d=n[0];a=d[2],o="m",c=`~X:${d[0].toFixed(2)} Y:${d[1].toFixed(2)} Z:${d[2].toFixed(2)} m`,l=`${ws(t[0].snapKind)} • ${t[0].elementName??"Yüzey"} (Yerel model)`}else if(this.activeMode==="distance3d"){const d=gi(n[0],n[1]),u=Bi(n[0],n[1]),f=n[1][2]-n[0][2];a=d,o="m",c=`~3B: ${d.toFixed(2)} m`,l=`Yaklaşık Yatay: ~${u.toFixed(2)} m | ~ΔZ: ${f>=0?"+":""}${f.toFixed(2)} m`}else if(this.activeMode==="distanceH"){const d=Bi(n[0],n[1]),u=gi(n[0],n[1]);a=d,o="m",c=`~Yatay: ${d.toFixed(2)} m`,l=`Yaklaşık 3B: ~${u.toFixed(2)} m | ΔX: ${(n[1][0]-n[0][0]).toFixed(2)} m, ΔY: ${(n[1][1]-n[0][1]).toFixed(2)} m`}else if(this.activeMode==="elevation"){const d=Hx(n[0],n[1]);a=d.deltaZ,o="m",c=`~ΔZ: ${d.deltaZ>=0?"+":""}${d.deltaZ.toFixed(2)} m`,l=`|~ΔZ|: ${d.absDeltaZ.toFixed(2)} m | Yerel Z1:${n[0][2].toFixed(2)} → Z2:${n[1][2].toFixed(2)} m | Eğim: ~${d.slopeDeg.toFixed(1)}°`}else if(this.activeMode==="polyline"){const d=vd(n);a=d.total3D,o="m",c=`~Toplam: ${d.total3D.toFixed(2)} m`,l=`Yaklaşık Yatay: ~${d.totalHorizontal.toFixed(2)} m | ${t.length-1} parça (${t.length} nokta)`}else if(this.activeMode==="area"){const d=_d(n);a=d.areaM2,o="m²",c=`~Alan: ${d.areaM2.toFixed(2)} m²`,l=`Yaklaşık Çevre: ~${d.perimeterHorizontalM.toFixed(2)} m (3B: ~${d.perimeter3DM.toFixed(2)} m)`}else if(this.activeMode==="angle"){const d=yd(n[0],n[1],n[2]);a=d.angleDeg,o="°",c=`~Açı: ${d.angleDeg.toFixed(1)}°`,l=`Bütünler: ~${d.supplementaryDeg.toFixed(1)}° (Köşe: P2)`}const h={id:i,type:this.activeMode,labelTr:s,primaryValue:a,unit:o,formattedSummary:c,detailsText:l,points:t,excludeOverlays:this.excludeOverlays};return this.records.push(h),this.buildCommittedVisual(h),this.clearDraft(),this.cb.onStateChange?.(),h}undo(){if(this.draftPoints.length>0)return this.draftPoints.pop(),this.rebuildDraftVisual(),this.cb.onStateChange?.(),!0;if(this.records.length>0){const e=this.records[this.records.length-1];return this.deleteRecord(e.id),!0}return!1}deleteRecord(e){const t=this.records.findIndex(i=>i.id===e);if(t===-1)return;this.records.splice(t,1);const n=this.visuals.get(e);n&&(this.disposeGroup(n.group),this.rootGroup.remove(n.group),n.labelEl.remove(),this.visuals.delete(e)),this.cb.onStateChange?.()}clearAll(){this.clearDraft();for(const e of this.visuals.values())this.disposeGroup(e.group),this.rootGroup.remove(e.group),e.labelEl.remove();this.visuals.clear(),this.records=[],this.cb.onStateChange?.()}clearDraft(){this.draftPoints=[],this.disposeGroup(this.draftGroup),this.previewLine.visible=!1,this.draftLabelEl.classList.add("hidden")}updateLabels(e,t,n){if(this.visuals.size!==0)for(const i of this.visuals.values()){const s=this.records.find(a=>a.id===i.id);s&&this.positionLabel(i.labelEl,i.anchorGlb,`${s.id} • ${s.formattedSummary}`,e,t,n)}}positionLabel(e,t,n,i,s,a){if(this.tmpProj.copy(t).project(i),this.tmpProj.z>1||this.tmpProj.z<-1){e.classList.add("hidden");return}const o=(this.tmpProj.x*.5+.5)*s,c=(-this.tmpProj.y*.5+.5)*a;if(o<-40||o>s+40||c<-30||c>a+30){e.classList.add("hidden");return}e.textContent=n,e.style.transform=`translate(-50%, -135%) translate(${o.toFixed(1)}px, ${c.toFixed(1)}px)`,e.classList.remove("hidden")}rebuildDraftVisual(){if(this.disposeGroup(this.draftGroup),this.draftPoints.length===0)return;const e=this.draftPoints.map(t=>new w(t.glb[0],t.glb[1]+.015,t.glb[2]));for(let t=0;t<e.length;t++){const n=new Ze(this.pointSphereGeom,this.matForSnap(this.draftPoints[t].snapKind));n.position.copy(e[t]),this.draftGroup.add(n)}if(e.length>=2){const t=new nt().setFromPoints(e);this.draftGroup.add(new Qt(t,this.matLinePrimary))}}buildCommittedVisual(e){const t=new kn,n=e.points.map(a=>new w(a.glb[0],a.glb[1]+.015,a.glb[2]));for(let a=0;a<n.length;a++){const o=new Ze(this.pointSphereGeom,this.matForSnap(e.points[a].snapKind));o.position.copy(n[a]),t.add(o)}let i=n[0].clone();if(e.type==="distance3d"&&n.length===2)t.add(new Qt(new nt().setFromPoints(n),this.matLinePrimary)),i=n[0].clone().add(n[1]).multiplyScalar(.5);else if(e.type==="distanceH"&&n.length===2){const a=new w(n[1].x,n[0].y,n[1].z);t.add(new Qt(new nt().setFromPoints([n[0],a]),this.matLinePrimary)),t.add(new Qt(new nt().setFromPoints([a,n[1]]),this.matLineGuide)),i=n[0].clone().add(a).multiplyScalar(.5)}else if(e.type==="elevation"&&n.length===2){const a=new w(n[0].x,n[1].y,n[0].z);t.add(new Qt(new nt().setFromPoints([n[0],a]),this.matLinePrimary)),t.add(new Qt(new nt().setFromPoints([a,n[1]]),this.matLineGuide)),i=n[0].clone().add(a).multiplyScalar(.5)}else if(e.type==="polyline"&&n.length>=2)t.add(new Qt(new nt().setFromPoints(n),this.matLinePrimary)),i=n[Math.floor(n.length/2)].clone();else if(e.type==="area"&&n.length>=3){const a=[...n,n[0]];t.add(new Qt(new nt().setFromPoints(a),this.matLinePrimary));const o=n.reduce((u,f)=>u+f.y,0)/n.length+.01,c=n.map(u=>new se(u.x,-u.z)),l=new Pu(c),h=new ml(l),d=h.getAttribute("position");for(let u=0;u<d.count;u++){const f=d.getX(u),g=d.getY(u);d.setXYZ(u,f,o,-g)}h.computeVertexNormals(),t.add(new Ze(h,this.matAreaFill)),i=new w;for(const u of n)i.add(u);i.divideScalar(n.length),i.y=o+.08}else if(e.type==="angle"&&n.length===3){t.add(new Qt(new nt().setFromPoints(n),this.matLinePrimary));const a=n[0].clone().sub(n[1]),o=n[2].clone().sub(n[1]),c=Math.min(a.length(),o.length())*.28;if(c>.04){a.normalize(),o.normalize();const l=[];for(let h=0;h<=20;h++){const d=h/20;this.tmpNorm.copy(a).lerp(o,d).normalize().multiplyScalar(c).add(n[1]),l.push(this.tmpNorm.clone())}t.add(new Qt(new nt().setFromPoints(l),this.matLineGuide))}i=n[1].clone().add(new w(0,.14,0))}const s=document.createElement("div");s.className="meas-label",this.labelHost.appendChild(s),this.rootGroup.add(t),this.visuals.set(e.id,{id:e.id,group:t,anchorGlb:i,labelEl:s})}matForSnap(e){return e==="vertex"?this.matVertex:e==="edge"?this.matEdge:this.matSurface}isMeasurementObject(e){let t=e;for(;t;){if(t===this.rootGroup)return!0;t=t.parent}return!1}disposeGroup(e){for(const t of[...e.children])(t.isMesh||t.isLine)&&t.geometry?.dispose(),e.remove(t)}dispose(){this.clearAll(),this.pointSphereGeom.dispose(),this.previewMarker.geometry.dispose(),this.previewLine.geometry.dispose(),this.matSurface.dispose(),this.matVertex.dispose(),this.matEdge.dispose(),this.matLinePrimary.dispose(),this.matLineGuide.dispose(),this.matAreaFill.dispose(),this.labelHost.remove(),this.scene.remove(this.rootGroup)}}const Yu=0,$x=1,Wx=2,xd=2,Fo=1.25,Md=1,an=32,Mt=an/4,qu=65535,Da=Math.pow(2,-24),Sl=Symbol("SKIP_GENERATION"),Ku={strategy:Yu,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Sl]:!1};function gt(r,e,t){return t.min.x=e[r],t.min.y=e[r+1],t.min.z=e[r+2],t.max.x=e[r+3],t.max.y=e[r+4],t.max.z=e[r+5],t}function $c(r){let e=-1,t=-1/0;for(let n=0;n<3;n++){const i=r[n+3]-r[n];i>t&&(t=i,e=n)}return e}function Sd(r,e,t){for(let n=0;n<3;n++){const i=e[r+2*n],s=e[r+2*n+1],a=i-s,o=i+s;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function Uo(r){const e=r[3]-r[0],t=r[4]-r[1],n=r[5]-r[2];return 2*(e*t+t*n+n*e)}function vt(r,e){return e[r+15]===qu}function Ct(r,e){return e[r+6]}function zt(r,e){return e[r+14]}function Tt(r){return r+Mt}function Et(r,e){const t=e[r+6];return r+t*Mt}function Tl(r,e){return e[r+7]}function Oo(r,e,t,n,i){let s=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,h=-1/0,d=1/0,u=1/0,f=1/0,g=-1/0,y=-1/0,m=-1/0;const p=r.offset||0;for(let v=(e-p)*6,_=(e+t-p)*6;v<_;v+=6){const b=r[v+0],S=r[v+1],E=b-S,T=b+S;E<s&&(s=E),T>c&&(c=T),b<d&&(d=b),b>g&&(g=b);const R=r[v+2],M=r[v+3],x=R-M,C=R+M;x<a&&(a=x),C>l&&(l=C),R<u&&(u=R),R>y&&(y=R);const I=r[v+4],L=r[v+5],F=I-L,z=I+L;F<o&&(o=F),z>h&&(h=z),I<f&&(f=I),I>m&&(m=I)}n[0]=s,n[1]=a,n[2]=o,n[3]=c,n[4]=l,n[5]=h,i[0]=d,i[1]=u,i[2]=f,i[3]=g,i[4]=y,i[5]=m}const Ln=8,El=8,Bo=new Int32Array(Ln),Cn=new Float32Array(Ln*6),os=new Float32Array(Ln*6),Sn=new Float32Array(6),la=new Float32Array(6),hi=new Int32Array(El),Td=new Float32Array(El*6);function jx(r,e,t,n){for(let i=0;i<3;i++){const s=e[r+2*i],a=e[r+2*i+1],o=s-a,c=s+a;o<t[n+i]&&(t[n+i]=o),c>t[n+i+3]&&(t[n+i+3]=c)}}function Ed(r,e){const t=r[e+3]-r[e],n=r[e+4]-r[e+1],i=r[e+5]-r[e+2];return 2*(t*n+n*i+i*t)}function Xx(r,e,t,n,i,s){let a=-1,o=0;if(s===Yu)a=$c(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(s===$x)a=$c(r),a!==-1&&(o=Yx(t,n,i,a));else if(s===Wx){const c=Uo(r);let l=Fo*i;const h=t.offset||0,d=(n-h)*6,u=(n+i-h)*6;for(let f=0;f<3;f++){const g=e[f],p=(e[f+3]-g)/Ln;if(i<El){for(let v=0;v<i;v++){const _=d+v*6,b=t[_+2*f];let S=v;for(;S>0&&t[hi[S-1]+2*f]>b;)hi[S]=hi[S-1],S--;hi[S]=_}for(let v=0;v<3;v++)Sn[v]=1/0,Sn[v+3]=-1/0,la[v]=1/0,la[v+3]=-1/0;for(let v=i-1;v>=0;v--)Sd(hi[v],t,la),Td.set(la,v*6);for(let v=0;v<i-1;v++){Sd(hi[v],t,Sn);const _=t[hi[v+1]+2*f];if(t[hi[v]+2*f]===_)continue;const b=v+1,S=i-b,E=Uo(Sn)/c,T=Ed(Td,b*6)/c,R=Md+Fo*(E*b+T*S);R<l&&(a=f,l=R,o=_)}}else{for(let b=0;b<Ln;b++){Bo[b]=0;for(let S=0;S<3;S++)Cn[b*6+S]=1/0,Cn[b*6+S+3]=-1/0}for(let b=d;b<u;b+=6){let T=~~((t[b+2*f]-g)/p);T>=Ln&&(T=Ln-1),Bo[T]++,jx(b,t,Cn,T*6)}const v=(Ln-1)*6;for(let b=0;b<6;b++)os[v+b]=Cn[v+b];for(let b=Ln-2;b>=0;b--){const S=b*6,E=S+6;for(let T=0;T<3;T++)os[S+T]=Math.min(Cn[S+T],os[E+T]),os[S+T+3]=Math.max(Cn[S+T+3],os[E+T+3])}let _=0;for(let b=0;b<Ln-1;b++){const S=b*6,E=Bo[b];if(E!==0)for(let C=0;C<3;C++)_===0?(Sn[C]=Cn[S+C],Sn[C+3]=Cn[S+C+3]):(Sn[C]=Math.min(Sn[C],Cn[S+C]),Sn[C+3]=Math.max(Sn[C+3],Cn[S+C+3]));_+=E;let T=0,R=0;_!==0&&(T=Uo(Sn)/c);const M=i-_;M!==0&&(R=Ed(os,S+6)/c);const x=Md+Fo*(T*_+R*M);x<l&&(a=f,l=x,o=g+p+b*p)}}}}else typeof s=="function"?{axis:a,pos:o}=s(r,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:a,pos:o}}function Yx(r,e,t,n){let i=0;const s=r.offset;for(let a=e,o=e+t;a<o;a++)i+=r[(a-s)*6+n*2];return i/t}function qx(r,e,t,n,i,s){let a=n,o=n+i-1;const c=s.pos,l=s.axis*2,h=t.offset||0;for(;;){for(;a<=o&&t[(a-h)*6+l]<c;)a++;for(;a<=o&&t[(o-h)*6+l]>=c;)o--;if(a<o){for(let d=0;d<e;d++){let u=r[a*e+d];r[a*e+d]=r[o*e+d],r[o*e+d]=u}for(let d=0;d<6;d++){const u=a-h,f=o-h,g=t[u*6+d];t[u*6+d]=t[f*6+d],t[f*6+d]=g}a++,o--}else return a}}const Kx=Math.pow(2,32),cs=new Float32Array(6),ha=new Float32Array(6);function Zx(r,e,t,n,i,s){const{maxDepth:a,verbose:o,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:d,useSharedArrayBuffer:u=!1}=i,f=r.primitiveBuffer,g=r.primitiveBufferStride,y=u?SharedArrayBuffer:ArrayBuffer,m=new y(an*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),v=new Uint32Array(m),_=new Uint16Array(m);let b=0,S=!1;return Oo(e,t,n,cs,ha),R(t,n,0),m.slice(0,b*an);function E(M){d&&d((M-s.offset)/s.count)}function T(M,x,C){const I=M*2;v[M+6]=x,_[I+14]=C,_[I+15]=qu,E(x+C)}function R(M,x,C){const I=b++,L=I*Mt;p.set(cs,L),!S&&C>=a&&(S=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));const F=x>l;if(x<=c&&!F||C>=a){T(L,M,x);return}const z=Xx(cs,ha,e,M,x,h);let G=z.axis===-1?-1:qx(f,g,e,M,x,z);if(z.axis===-1||G===M||G===M+x){if(!F){T(L,M,x);return}z.axis=Math.max(0,$c(cs)),G=M+Math.max(1,Math.floor(x/2))}v[L+7]=z.axis;const j=G-M;Oo(e,M,j,cs,ha),R(M,j,C+1);const H=b-I;if(H>Kx)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[L+6]=H;const Q=x-j;Oo(e,G,Q,cs,ha),R(G,Q,C+1)}}function Jx(r,e){const t=r.getRootRanges(e.range),n=t[0],i=t[t.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},a=new Float32Array(6*s.count);a.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,a),r._roots=t.map(o=>Zx(r,a,o.offset,o.count,e,s))}class Al{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}class Qx{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const e=[];let t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}}const at=new Qx;let bi,xs;const ls=[],da=new Al(()=>new $e);function e0(r,e,t,n,i,s){bi=da.getPrimitive(),xs=da.getPrimitive(),ls.push(bi,xs),at.setBuffer(r._roots[e]);const a=Wc(0,r.geometry,t,n,i,s);at.clearBuffer(),da.releasePrimitive(bi),da.releasePrimitive(xs),ls.pop(),ls.pop();const o=ls.length;return o>0&&(xs=ls[o-1],bi=ls[o-2]),a}function Wc(r,e,t,n,i=null,s=0,a=0){const{float32Array:o,uint16Array:c,uint32Array:l}=at;let h=r*2;if(vt(h,c)){const g=Ct(r,l),y=zt(h,c);return gt(r,o,bi),n(g,y,!1,a,s+r/Mt,bi)}else{let I=function(F){const{uint16Array:z,uint32Array:G}=at;let j=F*2;for(;!vt(j,z);)F=Tt(F),j=F*2;return Ct(F,G)},L=function(F){const{uint16Array:z,uint32Array:G}=at;let j=F*2;for(;!vt(j,z);)F=Et(F,G),j=F*2;return Ct(F,G)+zt(j,z)};var u=I,f=L;const g=Tt(r),y=Et(r,l);let m=g,p=y,v,_,b,S;if(i&&(b=bi,S=xs,gt(m,o,b),gt(p,o,S),v=i(b),_=i(S),_<v)){m=y,p=g;const F=v;v=_,_=F,b=S}b||(b=bi,gt(m,o,b));const E=vt(m*2,c),T=t(b,E,v,a+1,s+m/Mt);let R;if(T===xd){const F=I(m),G=L(m)-F;R=n(F,G,!0,a+1,s+m/Mt,b)}else R=T&&Wc(m,e,t,n,i,s,a+1);if(R)return!0;S=xs,gt(p,o,S);const M=vt(p*2,c),x=t(S,M,_,a+1,s+p/Mt);let C;if(x===xd){const F=I(p),G=L(p)-F;C=n(F,G,!0,a+1,s+p/Mt,S)}else C=x&&Wc(p,e,t,n,i,s,a+1);return!!C}}const mr=new at.constructor,Oa=new at.constructor,di=new Al(()=>new $e),hs=new $e,ds=new $e,zo=new $e,Ho=new $e;let Go=!1;function t0(r,e,t,n){if(Go)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Go=!0;const i=r._roots,s=e._roots;let a,o=0,c=0;const l=new Ce().copy(t).invert();for(let h=0,d=i.length;h<d;h++){mr.setBuffer(i[h]),c=0;const u=di.getPrimitive();gt(0,mr.float32Array,u),u.applyMatrix4(l);for(let f=0,g=s.length;f<g&&(Oa.setBuffer(s[f]),a=Tn(0,0,t,l,n,o,c,0,0,u),Oa.clearBuffer(),c+=s[f].byteLength/an,!a);f++);if(di.releasePrimitive(u),mr.clearBuffer(),o+=i[h].byteLength/an,a)break}return Go=!1,a}function Tn(r,e,t,n,i,s=0,a=0,o=0,c=0,l=null,h=!1){let d,u;h?(d=Oa,u=mr):(d=mr,u=Oa);const f=d.float32Array,g=d.uint32Array,y=d.uint16Array,m=u.float32Array,p=u.uint32Array,v=u.uint16Array,_=r*2,b=e*2,S=vt(_,y),E=vt(b,v);let T=!1;if(E&&S)h?T=i(Ct(e,p),zt(e*2,v),Ct(r,g),zt(r*2,y),c,a+e/Mt,o,s+r/Mt):T=i(Ct(r,g),zt(r*2,y),Ct(e,p),zt(e*2,v),o,s+r/Mt,c,a+e/Mt);else if(E){const R=di.getPrimitive();gt(e,m,R),R.applyMatrix4(t);const M=Tt(r),x=Et(r,g);gt(M,f,hs),gt(x,f,ds);const C=R.intersectsBox(hs),I=R.intersectsBox(ds);T=C&&Tn(e,M,n,t,i,a,s,c,o+1,R,!h)||I&&Tn(e,x,n,t,i,a,s,c,o+1,R,!h),di.releasePrimitive(R)}else{const R=Tt(e),M=Et(e,p);gt(R,m,zo),gt(M,m,Ho);const x=l.intersectsBox(zo),C=l.intersectsBox(Ho);if(x&&C)T=Tn(r,R,t,n,i,s,a,o,c+1,l,h)||Tn(r,M,t,n,i,s,a,o,c+1,l,h);else if(x)if(S)T=Tn(r,R,t,n,i,s,a,o,c+1,l,h);else{const I=di.getPrimitive();I.copy(zo).applyMatrix4(t);const L=Tt(r),F=Et(r,g);gt(L,f,hs),gt(F,f,ds);const z=I.intersectsBox(hs),G=I.intersectsBox(ds);T=z&&Tn(R,L,n,t,i,a,s,c,o+1,I,!h)||G&&Tn(R,F,n,t,i,a,s,c,o+1,I,!h),di.releasePrimitive(I)}else if(C)if(S)T=Tn(r,M,t,n,i,s,a,o,c+1,l,h);else{const I=di.getPrimitive();I.copy(Ho).applyMatrix4(t);const L=Tt(r),F=Et(r,g);gt(L,f,hs),gt(F,f,ds);const z=I.intersectsBox(hs),G=I.intersectsBox(ds);T=z&&Tn(M,L,n,t,i,a,s,c,o+1,I,!h)||G&&Tn(M,F,n,t,i,a,s,c,o+1,I,!h),di.releasePrimitive(I)}}return T}const Vo=new class{constructor(){let r=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=r=s._roots[a],this.uint16Array=t=new Uint16Array(r),this.uint32Array=e=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=s=>{let a=s*2;for(;!vt(a,t);)s=Tt(s),a=s*2;return Ct(s,e)},this.getRangeEnd=s=>{let a=s*2;for(;!vt(a,t);)s=Et(s,e),a=s*2;return Ct(s,e)+zt(a,t)};const i=(s,a,o)=>{const c=a*2,l=vt(c,t);if(!s(o,l,a)&&!l){const d=Tt(a),u=Et(a,e);i(s,d,o+1),i(s,u,o+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((a,o,c)=>{if(o){const l=c*2,h=e[c+6],d=t[l+14];return s(a,o,new Float32Array(r,c*4,6),h,d)}else{const l=Tl(c,e);return s(a,o,new Float32Array(r,c*4,6),l)}})}}},n0="0.10.0",Ad=new $e,us=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=n0);class i0{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Ku,...e},Jx(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let s=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,h=-1/0;for(let d=e,u=e+t;d<u;d++){this.writePrimitiveBounds(d,us,0);const[f,g,y,m,p,v]=us;f<s&&(s=f),m>c&&(c=m),g<a&&(a=g),p>l&&(l=p),y<o&&(o=y),v>h&&(h=v)}return n[i+0]=s,n[i+1]=a,n[i+2]=o,n[i+3]=c,n[i+4]=l,n[i+5]=h,n}computePrimitiveBounds(e,t,n){const i=n.offset||0;for(let s=e,a=e+t;s<a;s++){this.writePrimitiveBounds(s,us,0);const[o,c,l,h,d,u]=us,f=(o+h)/2,g=(c+d)/2,y=(l+u)/2,m=(h-o)/2,p=(d-c)/2,v=(u-l)/2,_=(s-i)*6;n[_+0]=f,n[_+1]=m+(Math.abs(f)+m)*Da,n[_+2]=g,n[_+3]=p+(Math.abs(g)+p)*Da,n[_+4]=y,n[_+5]=v+(Math.abs(y)+v)*Da}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){const n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{const n=this._roots;for(let i=0;i<n.length;i++){const s=n[i],a=new Uint32Array(s),o=new Uint16Array(s),c=s.byteLength/an;for(let l=0;l<c;l++){const h=Mt*l,d=2*h;vt(d,o)&&(a[h+6]+=e)}}}}traverse(e,t=0){Vo.setBVH(this,t),Vo.traverse(e),Vo.reset()}refit(){const e=this._roots;for(let t=0,n=e.length;t<n;t++){const i=e[t],s=new Uint32Array(i),a=new Uint16Array(i),o=new Float32Array(i),c=i.byteLength/an;for(let l=c-1;l>=0;l--){const h=l*Mt,d=h*2;if(vt(d,a)){const f=Ct(h,s),g=zt(d,a);this.writePrimitiveRangeBounds(f,g,us,0),o.set(us,h)}else{const f=Tt(h),g=Et(h,s);for(let y=0;y<3;y++){const m=o[f+y],p=o[f+y+3],v=o[g+y],_=o[g+y+3];o[h+y]=m<v?m:v,o[h+y+3]=p>_?p:_}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{gt(0,new Float32Array(n),Ad),e.union(Ad)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:a,iterate:o}=e;if(i&&s){const d=i;i=(u,f,g,y,m)=>d(u,f,g,y,m)?!0:o(u,f,this,s,g,y,a)}else i||(s?i=(d,u,f,g)=>o(d,u,this,s,f,g,a):i=(d,u,f)=>f);let c=!1,l=0;const h=this._roots;for(let d=0,u=h.length;d<u;d++){const f=h[d];if(c=e0(this,d,n,i,t,l),c)break;l+=f.byteLength/an}return c}bvhcast(e,t,n){let{intersectsRanges:i}=n;return t0(this,e,t,i)}}function s0(){return typeof SharedArrayBuffer<"u"}function wl(r){return r.index?r.index.count:r.attributes.position.count}function Wa(r){return wl(r)/3}function r0(r,e=ArrayBuffer){return r>65535?new Uint32Array(new e(4*r)):new Uint16Array(new e(2*r))}function a0(r,e){if(!r.index){const t=r.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=r0(t,n);r.setIndex(new bt(i,1));for(let s=0;s<t;s++)i[s]=s}}function o0(r,e,t){const n=wl(r)/t,i=e||r.drawRange,s=i.start/t,a=(i.start+i.count)/t,o=Math.max(0,s),c=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(c)}}function c0(r,e){return r.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function wd(r,e,t){const n=o0(r,e,t),i=c0(r,t);if(!i.length)return[n];const s=[],a=n.offset,o=n.offset+n.count,c=wl(r)/t,l=[];for(const u of i){const{offset:f,count:g}=u,y=f,m=isFinite(g)?g:c-f,p=f+m;y<o&&p>a&&(l.push({pos:Math.max(a,y),isStart:!0}),l.push({pos:Math.min(o,p),isStart:!1}))}l.sort((u,f)=>u.pos!==f.pos?u.pos-f.pos:u.type==="end"?-1:1);let h=0,d=null;for(const u of l){const f=u.pos;h!==0&&f!==d&&s.push({offset:d,count:f-d}),h+=u.isStart?1:-1,d=f}return s}function l0(r,e){const t=r[r.length-1],n=t.offset+t.count>2**16,i=r.reduce((l,h)=>l+h.count,0),s=n?4:2,a=e?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),o=n?new Uint32Array(a):new Uint16Array(a);let c=0;for(let l=0;l<r.length;l++){const{offset:h,count:d}=r[l];for(let u=0;u<d;u++)o[c+u]=h+u;c+=d}return o}class h0 extends i0{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!s0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Ku,...t},t[Sl]||this.init(t)}init(e){const{geometry:t,primitiveStride:n}=this;if(e.indirect){const i=wd(t,e.range,n),s=l0(i,e.useSharedArrayBuffer);this._indirectBuffer=s}else a0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new $e))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:wd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class ni{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let s=0,a=e.length;s<a;s++){const c=e[s][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let s=0,a=t.length;s<a;s++){const o=t[s],c=e.dot(o);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}}ni.prototype.setFromBox=(function(){const r=new w;return function(t,n){const i=n.min,s=n.max;let a=1/0,o=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){r.x=i.x*c+s.x*(1-c),r.y=i.y*l+s.y*(1-l),r.z=i.z*h+s.z*(1-h);const d=t.dot(r);a=Math.min(d,a),o=Math.max(d,o)}this.min=a,this.max=o}})();const d0=(function(){const r=new w,e=new w,t=new w;return function(i,s,a){const o=i.start,c=r,l=s.start,h=e;t.subVectors(o,l),r.subVectors(i.end,i.start),e.subVectors(s.end,s.start);const d=t.dot(h),u=h.dot(c),f=h.dot(h),g=t.dot(c),m=c.dot(c)*f-u*u;let p,v;m!==0?p=(d*u-g*f)/m:p=0,v=(d+p*u)/f,a.x=p,a.y=v}})(),Rl=(function(){const r=new se,e=new w,t=new w;return function(i,s,a,o){d0(i,s,r);let c=r.x,l=r.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,a),s.at(l,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(l>=0&&l<=1){c<0?i.at(0,a):i.at(1,a),s.closestPointToPoint(a,!0,o);return}else{let h;c<0?h=i.start:h=i.end;let d;l<0?d=s.start:d=s.end;const u=e,f=t;if(i.closestPointToPoint(d,!0,e),s.closestPointToPoint(h,!0,t),u.distanceToSquared(d)<=f.distanceToSquared(h)){a.copy(u),o.copy(d);return}else{a.copy(h),o.copy(f);return}}}})(),u0=(function(){const r=new w,e=new w,t=new Dn,n=new ti;return function(s,a){const{radius:o,center:c}=s,{a:l,b:h,c:d}=a;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o||(n.start=l,n.end=d,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o)||(n.start=h,n.end=d,n.closestPointToPoint(c,!0,r).distanceTo(c)<=o))return!0;const y=a.getPlane(t);if(Math.abs(y.distanceToPoint(c))<=o){const p=y.projectPoint(c,e);if(a.containsPoint(p))return!0}return!1}})(),f0=["x","y","z"],Kn=1e-15,Rd=Kn*Kn;function hn(r){return Math.abs(r)<Kn}class Pn extends Nt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new w),this.satBounds=new Array(4).fill().map(()=>new ni),this.points=[this.a,this.b,this.c],this.plane=new Dn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ti,this.needsUpdate=!0}intersectsSphere(e){return u0(e,this)}update(){const e=this.a,t=this.b,n=this.c,i=this.points,s=this.satAxes,a=this.satBounds,o=s[0],c=a[0];this.getNormal(o),c.setFromPoints(o,i);const l=s[1],h=a[1];l.subVectors(e,t),h.setFromPoints(l,i);const d=s[2],u=a[2];d.subVectors(t,n),u.setFromPoints(d,i);const f=s[3],g=a[3];f.subVectors(n,e),g.setFromPoints(f,i);const y=l.length(),m=d.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,y<Kn?m<Kn||p<Kn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Kn?p<Kn?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<Kn&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}}Pn.prototype.closestPointToSegment=(function(){const r=new w,e=new w,t=new ti;return function(i,s=null,a=null){this.needsUpdate&&this.update();const{start:o,end:c}=i,l=this.points;let h,d=1/0;const u=this.plane.distanceToPoint(o),f=this.plane.distanceToPoint(c);if(u*f<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),a&&a.copy(r),0;for(let g=0;g<3;g++){const y=(g+1)%3;t.start.copy(l[g]),t.end.copy(l[y]),Rl(t,i,r,e),h=r.distanceToSquared(e),h<d&&(d=h,s&&s.copy(r),a&&a.copy(e))}return this.closestPointToPoint(o,r),h=o.distanceToSquared(r),h<d&&(d=h,s&&s.copy(r),a&&a.copy(o)),this.closestPointToPoint(c,r),h=c.distanceToSquared(r),h<d&&(d=h,s&&s.copy(r),a&&a.copy(c)),Math.sqrt(d)}})();Pn.prototype.intersectsTriangle=(function(){const r=new Pn,e=new ni,t=new ni,n=new w,i=new w,s=new w,a=new w,o=new ti,c=new ti,l=new w,h=new se,d=new se;function u(_,b,S,E){const T=n;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?T.copy(_.plane.normal):T.copy(b.plane.normal);const R=_.satBounds,M=_.satAxes;for(let I=1;I<4;I++){const L=R[I],F=M[I];if(e.setFromPoints(F,b.points),L.isSeparated(e)||(a.copy(T).cross(F),e.setFromPoints(a,_.points),t.setFromPoints(a,b.points),e.isSeparated(t)))return!1}const x=b.satBounds,C=b.satAxes;for(let I=1;I<4;I++){const L=x[I],F=C[I];if(e.setFromPoints(F,_.points),L.isSeparated(e)||(a.crossVectors(T,F),e.setFromPoints(a,_.points),t.setFromPoints(a,b.points),e.isSeparated(t)))return!1}return S&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function f(_,b,S,E,T,R,M,x,C,I,L){let F=M/(M-x);I.x=E+(T-E)*F,L.start.subVectors(b,_).multiplyScalar(F).add(_),F=M/(M-C),I.y=E+(R-E)*F,L.end.subVectors(S,_).multiplyScalar(F).add(_)}function g(_,b,S,E,T,R,M,x,C,I,L){if(T>0)f(_.c,_.a,_.b,E,b,S,C,M,x,I,L);else if(R>0)f(_.b,_.a,_.c,S,b,E,x,M,C,I,L);else if(x*C>0||M!=0)f(_.a,_.b,_.c,b,S,E,M,x,C,I,L);else if(x!=0)f(_.b,_.a,_.c,S,b,E,x,M,C,I,L);else if(C!=0)f(_.c,_.a,_.b,E,b,S,C,M,x,I,L);else return!0;return!1}function y(_,b,S,E){const T=b.degenerateSegment,R=_.plane.distanceToPoint(T.start),M=_.plane.distanceToPoint(T.end);return hn(R)?hn(M)?u(_,b,S,E):(S&&(S.start.copy(T.start),S.end.copy(T.start)),_.containsPoint(T.start)):hn(M)?(S&&(S.start.copy(T.end),S.end.copy(T.end)),_.containsPoint(T.end)):_.plane.intersectLine(T,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),_.containsPoint(n)):!1}function m(_,b,S){const E=b.a;return hn(_.plane.distanceToPoint(E))&&_.containsPoint(E)?(S&&(S.start.copy(E),S.end.copy(E)),!0):!1}function p(_,b,S){const E=_.degenerateSegment,T=b.a;return E.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<Rd?(S&&(S.start.copy(T),S.end.copy(T)),!0):!1}function v(_,b,S,E){if(_.isDegenerateIntoSegment)if(b.isDegenerateIntoSegment){const T=_.degenerateSegment,R=b.degenerateSegment,M=i,x=s;T.delta(M),R.delta(x);const C=n.subVectors(R.start,T.start),I=M.x*x.y-M.y*x.x;if(hn(I))return!1;const L=(C.x*x.y-C.y*x.x)/I,F=-(M.x*C.y-M.y*C.x)/I;if(L<0||L>1||F<0||F>1)return!1;const z=T.start.z+M.z*L,G=R.start.z+x.z*F;return hn(z-G)?(S&&(S.start.copy(T.start).addScaledVector(M,L),S.end.copy(T.start).addScaledVector(M,L)),!0):!1}else return b.isDegenerateIntoPoint?p(_,b,S):y(b,_,S,E);else{if(_.isDegenerateIntoPoint)return b.isDegenerateIntoPoint?b.a.distanceToSquared(_.a)<Rd?(S&&(S.start.copy(_.a),S.end.copy(_.a)),!0):!1:b.isDegenerateIntoSegment?p(b,_,S):m(b,_,S);if(b.isDegenerateIntoPoint)return m(_,b,S);if(b.isDegenerateIntoSegment)return y(_,b,S,E)}}return function(b,S=null,E=!1){this.needsUpdate&&this.update(),b.isExtendedTriangle?b.needsUpdate&&b.update():(r.copy(b),r.update(),b=r);const T=v(this,b,S,E);if(T!==void 0)return T;const R=this.plane,M=b.plane;let x=M.distanceToPoint(this.a),C=M.distanceToPoint(this.b),I=M.distanceToPoint(this.c);hn(x)&&(x=0),hn(C)&&(C=0),hn(I)&&(I=0);const L=x*C,F=x*I;if(L>0&&F>0)return!1;let z=R.distanceToPoint(b.a),G=R.distanceToPoint(b.b),j=R.distanceToPoint(b.c);hn(z)&&(z=0),hn(G)&&(G=0),hn(j)&&(j=0);const H=z*G,Q=z*j;if(H>0&&Q>0)return!1;i.copy(R.normal),s.copy(M.normal);const ae=i.cross(s);let me=0,Ae=Math.abs(ae.x);const Fe=Math.abs(ae.y);Fe>Ae&&(Ae=Fe,me=1),Math.abs(ae.z)>Ae&&(me=2);const te=f0[me],de=this.a[te],oe=this.b[te],Se=this.c[te],Le=b.a[te],N=b.b[te],ne=b.c[te];if(g(this,de,oe,Se,L,F,x,C,I,h,o))return u(this,b,S,E);if(g(b,Le,N,ne,H,Q,z,G,j,d,c))return u(this,b,S,E);if(h.y<h.x){const xe=h.y;h.y=h.x,h.x=xe,l.copy(o.start),o.start.copy(o.end),o.end.copy(l)}if(d.y<d.x){const xe=d.y;d.y=d.x,d.x=xe,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<d.x||d.y<h.x?!1:(S&&(d.x>h.x?S.start.copy(c.start):S.start.copy(o.start),d.y<h.y?S.end.copy(c.end):S.end.copy(o.end)),!0)}})();Pn.prototype.distanceToPoint=(function(){const r=new w;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();Pn.prototype.distanceToTriangle=(function(){const r=new w,e=new w,t=["a","b","c"],n=new ti,i=new ti;return function(a,o=null,c=null){const l=o||c?n:null;if(this.intersectsTriangle(a,l,!0))return(o||c)&&(o&&l.getCenter(o),c&&l.getCenter(c)),0;let h=1/0;for(let d=0;d<3;d++){let u;const f=t[d],g=a[f];this.closestPointToPoint(g,r),u=g.distanceToSquared(r),u<h&&(h=u,o&&o.copy(r),c&&c.copy(g));const y=this[f];a.closestPointToPoint(y,r),u=y.distanceToSquared(r),u<h&&(h=u,o&&o.copy(y),c&&c.copy(r))}for(let d=0;d<3;d++){const u=t[d],f=t[(d+1)%3];n.set(this[u],this[f]);for(let g=0;g<3;g++){const y=t[g],m=t[(g+1)%3];i.set(a[y],a[m]),Rl(n,i,r,e);const p=r.distanceToSquared(e);p<h&&(h=p,o&&o.copy(r),c&&c.copy(e))}}return Math.sqrt(h)}})();class Yt{constructor(e,t,n){this.isOrientedBox=!0,this.min=new w,this.max=new w,this.matrix=new Ce,this.invMatrix=new Ce,this.points=new Array(8).fill().map(()=>new w),this.satAxes=new Array(3).fill().map(()=>new w),this.satBounds=new Array(3).fill().map(()=>new ni),this.alignedSatBounds=new Array(3).fill().map(()=>new ni),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}Yt.prototype.update=(function(){return function(){const e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){const u=1*l|2*h|4*d,f=i[u];f.x=l?n.x:t.x,f.y=h?n.y:t.y,f.z=d?n.z:t.z,f.applyMatrix4(e)}const s=this.satBounds,a=this.satAxes,o=i[0];for(let l=0;l<3;l++){const h=a[l],d=s[l],u=1<<l,f=i[u];h.subVectors(o,f),d.setFromPoints(h,i)}const c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Yt.prototype.intersectsBox=(function(){const r=new ni;return function(t){this.needsUpdate&&this.update();const n=t.min,i=t.max,s=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,o[0].isSeparated(r)||(r.min=n.y,r.max=i.y,o[1].isSeparated(r))||(r.min=n.z,r.max=i.z,o[2].isSeparated(r)))return!1;for(let c=0;c<3;c++){const l=a[c],h=s[c];if(r.setFromBox(l,t),h.isSeparated(r))return!1}return!0}})();Yt.prototype.intersectsTriangle=(function(){const r=new Pn,e=new Array(3),t=new ni,n=new ni,i=new w;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(r.copy(a),r.update(),a=r);const o=this.satBounds,c=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let u=0;u<3;u++){const f=o[u],g=c[u];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}const l=a.satBounds,h=a.satAxes,d=this.points;for(let u=0;u<3;u++){const f=l[u],g=h[u];if(t.setFromPoints(g,d),f.isSeparated(t))return!1}for(let u=0;u<3;u++){const f=c[u];for(let g=0;g<4;g++){const y=h[g];if(i.crossVectors(f,y),t.setFromPoints(i,e),n.setFromPoints(i,d),t.isSeparated(n))return!1}}return!0}})();Yt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Yt.prototype.distanceToPoint=(function(){const r=new w;return function(t){return this.closestPointToPoint(t,r),t.distanceTo(r)}})();Yt.prototype.distanceToBox=(function(){const r=["x","y","z"],e=new Array(12).fill().map(()=>new ti),t=new Array(12).fill().map(()=>new ti),n=new w,i=new w;return function(a,o=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(c||l)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.clampPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;const h=o*o,d=a.min,u=a.max,f=this.points;let g=1/0;for(let m=0;m<8;m++){const p=f[m];i.copy(p).clamp(d,u);const v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<h))return Math.sqrt(v)}let y=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){const _=(m+1)%3,b=(m+2)%3,S=p<<_|v<<b,E=1<<m|p<<_|v<<b,T=f[S],R=f[E];e[y].set(T,R);const x=r[m],C=r[_],I=r[b],L=t[y],F=L.start,z=L.end;F[x]=d[x],F[C]=p?d[C]:u[C],F[I]=v?d[I]:u[I],z[x]=u[x],z[C]=p?d[C]:u[C],z[I]=v?d[I]:u[I],y++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?u.x:d.x,i.y=p?u.y:d.y,i.z=v?u.z:d.z,this.closestPointToPoint(i,n);const _=i.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(i),_<h))return Math.sqrt(_)}for(let m=0;m<12;m++){const p=e[m];for(let v=0;v<12;v++){const _=t[v];Rl(p,_,n,i);const b=n.distanceToSquared(i);if(b<g&&(g=b,c&&c.copy(n),l&&l.copy(i),b<h))return Math.sqrt(b)}}return Math.sqrt(g)}})();class p0 extends Al{constructor(){super(()=>new Pn)}}const pn=new p0,er=new w,$o=new w;function m0(r,e,t={},n=0,i=1/0){const s=n*n,a=i*i;let o=1/0,c=null;if(r.shapecast({boundsTraverseOrder:h=>(er.copy(e).clamp(h.min,h.max),er.distanceToSquared(e)),intersectsBounds:(h,d,u)=>u<o&&u<a,intersectsTriangle:(h,d)=>{h.closestPointToPoint(e,er);const u=e.distanceToSquared(er);return u<o&&($o.copy(er),o=u,c=d),u<s}}),o===1/0)return null;const l=Math.sqrt(o);return t.point?t.point.copy($o):t.point=$o.clone(),t.distance=l,t.faceIndex=c,t}const ua=parseInt(Er)>=169,g0=parseInt(Er)<=161,Di=new w,Ii=new w,ki=new w,fa=new se,pa=new se,ma=new se,Pd=new w,Cd=new w,Ld=new w,tr=new w;function b0(r,e,t,n,i,s,a,o){let c;if(s===Ht?c=r.intersectTriangle(n,t,e,!0,i):c=r.intersectTriangle(e,t,n,s!==kt,i),c===null)return null;const l=r.origin.distanceTo(i);return l<a||l>o?null:{distance:l,point:i.clone()}}function Dd(r,e,t,n,i,s,a,o,c,l,h){Di.fromBufferAttribute(e,s),Ii.fromBufferAttribute(e,a),ki.fromBufferAttribute(e,o);const d=b0(r,Di,Ii,ki,tr,c,l,h);if(d){if(n){fa.fromBufferAttribute(n,s),pa.fromBufferAttribute(n,a),ma.fromBufferAttribute(n,o),d.uv=new se;const f=Nt.getInterpolation(tr,Di,Ii,ki,fa,pa,ma,d.uv);ua||(d.uv=f)}if(i){fa.fromBufferAttribute(i,s),pa.fromBufferAttribute(i,a),ma.fromBufferAttribute(i,o),d.uv1=new se;const f=Nt.getInterpolation(tr,Di,Ii,ki,fa,pa,ma,d.uv1);ua||(d.uv1=f),g0&&(d.uv2=d.uv1)}if(t){Pd.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,a),Ld.fromBufferAttribute(t,o),d.normal=new w;const f=Nt.getInterpolation(tr,Di,Ii,ki,Pd,Cd,Ld,d.normal);d.normal.dot(r.direction)>0&&d.normal.multiplyScalar(-1),ua||(d.normal=f)}const u={a:s,b:a,c:o,normal:new w,materialIndex:0};if(Nt.getNormal(Di,Ii,ki,u.normal),d.face=u,d.faceIndex=s,ua){const f=new w;Nt.getBarycoord(tr,Di,Ii,ki,f),d.barycoord=f}}return d}function Id(r){return r&&r.isMaterial?r.side:r}function ja(r,e,t,n,i,s,a){const o=n*3;let c=o+0,l=o+1,h=o+2;const{index:d,groups:u}=r;r.index&&(c=d.getX(c),l=d.getX(l),h=d.getX(h));const{position:f,normal:g,uv:y,uv1:m}=r.attributes;if(Array.isArray(e)){const p=n*3;for(let v=0,_=u.length;v<_;v++){const{start:b,count:S,materialIndex:E}=u[v];if(p>=b&&p<b+S){const T=Id(e[E]),R=Dd(t,f,g,y,m,c,l,h,T,s,a);if(R)if(R.faceIndex=n,R.face.materialIndex=E,i)i.push(R);else return R}}}else{const p=Id(e),v=Dd(t,f,g,y,m,c,l,h,p,s,a);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Lt(r,e,t,n){const i=r.a,s=r.b,a=r.c;let o=e,c=e+1,l=e+2;t&&(o=t.getX(o),c=t.getX(c),l=t.getX(l)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),a.x=n.getX(l),a.y=n.getY(l),a.z=n.getZ(l)}function v0(r,e,t,n,i,s,a,o){const{geometry:c,_indirectBuffer:l}=r;for(let h=n,d=n+i;h<d;h++)ja(c,e,t,h,s,a,o)}function _0(r,e,t,n,i,s,a){const{geometry:o,_indirectBuffer:c}=r;let l=1/0,h=null;for(let d=n,u=n+i;d<u;d++){let f;f=ja(o,e,t,d,null,s,a),f&&f.distance<l&&(h=f,l=f.distance)}return h}function y0(r,e,t,n,i,s,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let h=r,d=e+r;h<d;h++){let u;if(u=h,Lt(a,u*3,c,l),a.needsUpdate=!0,n(a,u,i,s))return!0}return!1}function x0(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,a,o,c,l=0;const h=r._roots;for(let u=0,f=h.length;u<f;u++)s=h[u],a=new Uint32Array(s),o=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(u,f,g=!1){const y=u*2;if(vt(y,o)){const m=Ct(u,a),p=zt(y,o);let v=1/0,_=1/0,b=1/0,S=-1/0,E=-1/0,T=-1/0;for(let R=3*m,M=3*(m+p);R<M;R++){let x=n[R];const C=i.getX(x),I=i.getY(x),L=i.getZ(x);C<v&&(v=C),C>S&&(S=C),I<_&&(_=I),I>E&&(E=I),L<b&&(b=L),L>T&&(T=L)}return c[u+0]!==v||c[u+1]!==_||c[u+2]!==b||c[u+3]!==S||c[u+4]!==E||c[u+5]!==T?(c[u+0]=v,c[u+1]=_,c[u+2]=b,c[u+3]=S,c[u+4]=E,c[u+5]=T,!0):!1}else{const m=Tt(u),p=Et(u,a);let v=g,_=!1,b=!1;if(e){if(!v){const x=m/Mt+f/an,C=p/Mt+f/an;_=e.has(x),b=e.has(C),v=!_&&!b}}else _=!0,b=!0;const S=v||_,E=v||b;let T=!1;S&&(T=d(m,f,v));let R=!1;E&&(R=d(p,f,v));const M=T||R;if(M)for(let x=0;x<3;x++){const C=m+x,I=p+x,L=c[C],F=c[C+3],z=c[I],G=c[I+3];c[u+x]=L<z?L:z,c[u+x+3]=F>G?F:G}return M}}}function bn(r,e,t,n,i){let s,a,o,c,l,h;const d=1/t.direction.x,u=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,y=t.origin.y,m=t.origin.z;let p=e[r],v=e[r+3],_=e[r+1],b=e[r+3+1],S=e[r+2],E=e[r+3+2];return d>=0?(s=(p-g)*d,a=(v-g)*d):(s=(v-g)*d,a=(p-g)*d),u>=0?(o=(_-y)*u,c=(b-y)*u):(o=(b-y)*u,c=(_-y)*u),s>c||o>a||((o>s||isNaN(s))&&(s=o),(c<a||isNaN(a))&&(a=c),f>=0?(l=(S-m)*f,h=(E-m)*f):(l=(E-m)*f,h=(S-m)*f),s>h||l>a)?!1:((l>s||s!==s)&&(s=l),(h<a||a!==a)&&(a=h),s<=i&&a>=n)}function M0(r,e,t,n,i,s,a,o){const{geometry:c,_indirectBuffer:l}=r;for(let h=n,d=n+i;h<d;h++){let u=l?l[h]:h;ja(c,e,t,u,s,a,o)}}function S0(r,e,t,n,i,s,a){const{geometry:o,_indirectBuffer:c}=r;let l=1/0,h=null;for(let d=n,u=n+i;d<u;d++){let f;f=ja(o,e,t,c?c[d]:d,null,s,a),f&&f.distance<l&&(h=f,l=f.distance)}return h}function T0(r,e,t,n,i,s,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let h=r,d=e+r;h<d;h++){let u;if(u=t.resolveTriangleIndex(h),Lt(a,u*3,c,l),a.needsUpdate=!0,n(a,u,i,s))return!0}return!1}function E0(r,e,t,n,i,s,a){at.setBuffer(r._roots[e]),bn(0,at.float32Array,n,s,a)&&jc(0,r,t,n,i,s,a),at.clearBuffer()}function jc(r,e,t,n,i,s,a){const{float32Array:o,uint16Array:c,uint32Array:l}=at,h=r*2;if(vt(h,c)){const u=Ct(r,l),f=zt(h,c);v0(e,t,n,u,f,i,s,a)}else{const u=Tt(r);bn(u,o,n,s,a)&&jc(u,e,t,n,i,s,a);const f=Et(r,l);bn(f,o,n,s,a)&&jc(f,e,t,n,i,s,a)}}const A0=["x","y","z"];function w0(r,e,t,n,i,s){at.setBuffer(r._roots[e]);let a=null;return bn(0,at.float32Array,n,i,s)&&(a=Xc(0,r,t,n,i,s)),at.clearBuffer(),a}function Xc(r,e,t,n,i,s){const{float32Array:a,uint16Array:o,uint32Array:c}=at;let l=r*2;if(vt(l,o)){const d=Ct(r,c),u=zt(l,o);return _0(e,t,n,d,u,i,s)}else{const d=Tl(r,c),u=A0[d],g=n.direction[u]>=0;let y,m;g?(y=Tt(r),m=Et(r,c)):(y=Et(r,c),m=Tt(r));const v=bn(y,a,n,i,s)?Xc(y,e,t,n,i,s):null;if(v){const S=v.point[u];if(g?S<=a[m+d]:S>=a[m+d+3])return v}const b=bn(m,a,n,i,s)?Xc(m,e,t,n,i,s):null;return v&&b?v.distance<=b.distance?v:b:v||b||null}}const ga=new $e,fs=new Pn,ps=new Pn,nr=new Ce,kd=new Yt,ba=new Yt;function R0(r,e,t,n){at.setBuffer(r._roots[e]);const i=Yc(0,r,t,n);return at.clearBuffer(),i}function Yc(r,e,t,n,i=null){const{float32Array:s,uint16Array:a,uint32Array:o}=at;let c=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),kd.set(t.boundingBox.min,t.boundingBox.max,n),i=kd),vt(c,a)){const h=e.geometry,d=h.index,u=h.attributes.position,f=t.index,g=t.attributes.position,y=Ct(r,o),m=zt(c,a);if(nr.copy(n).invert(),t.boundsTree)return gt(r,s,ba),ba.matrix.copy(nr),ba.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>ba.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=y*3,b=(m+y)*3;_<b;_+=3)if(Lt(ps,_,d,u),ps.needsUpdate=!0,v.intersectsTriangle(ps))return!0;return!1}});{const p=Wa(t);for(let v=y*3,_=(m+y)*3;v<_;v+=3){Lt(fs,v,d,u),fs.a.applyMatrix4(nr),fs.b.applyMatrix4(nr),fs.c.applyMatrix4(nr),fs.needsUpdate=!0;for(let b=0,S=p*3;b<S;b+=3)if(Lt(ps,b,f,g),ps.needsUpdate=!0,fs.intersectsTriangle(ps))return!0}}}else{const h=Tt(r),d=Et(r,o);return gt(h,s,ga),!!(i.intersectsBox(ga)&&Yc(h,e,t,n,i)||(gt(d,s,ga),i.intersectsBox(ga)&&Yc(d,e,t,n,i)))}}const va=new Ce,Wo=new Yt,ir=new Yt,P0=new w,C0=new w,L0=new w,D0=new w;function I0(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Wo.set(e.boundingBox.min,e.boundingBox.max,t),Wo.needsUpdate=!0;const o=r.geometry,c=o.attributes.position,l=o.index,h=e.attributes.position,d=e.index,u=pn.getPrimitive(),f=pn.getPrimitive();let g=P0,y=C0,m=null,p=null;i&&(m=L0,p=D0);let v=1/0,_=null,b=null;return va.copy(t).invert(),ir.matrix.copy(va),r.shapecast({boundsTraverseOrder:S=>Wo.distanceToBox(S),intersectsBounds:(S,E,T)=>T<v&&T<a?(E&&(ir.min.copy(S.min),ir.max.copy(S.max),ir.needsUpdate=!0),!0):!1,intersectsRange:(S,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:R=>ir.distanceToBox(R),intersectsBounds:(R,M,x)=>x<v&&x<a,intersectsRange:(R,M)=>{for(let x=R,C=R+M;x<C;x++){Lt(f,3*x,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=S,L=S+E;I<L;I++){Lt(u,3*I,l,c),u.needsUpdate=!0;const F=u.distanceToTriangle(f,g,m);if(F<v&&(y.copy(g),p&&p.copy(m),v=F,_=I,b=x),F<s)return!0}}}});{const T=Wa(e);for(let R=0,M=T;R<M;R++){Lt(f,3*R,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let x=S,C=S+E;x<C;x++){Lt(u,3*x,l,c),u.needsUpdate=!0;const I=u.distanceToTriangle(f,g,m);if(I<v&&(y.copy(g),p&&p.copy(m),v=I,_=x,b=R),I<s)return!0}}}}}),pn.releasePrimitive(u),pn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(va),y.applyMatrix4(va),i.distance=y.sub(i.point).length(),i.faceIndex=b),n)}function k0(r,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=r.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let s,a,o,c,l=0;const h=r._roots;for(let u=0,f=h.length;u<f;u++)s=h[u],a=new Uint32Array(s),o=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(u,f,g=!1){const y=u*2;if(vt(y,o)){const m=Ct(u,a),p=zt(y,o);let v=1/0,_=1/0,b=1/0,S=-1/0,E=-1/0,T=-1/0;for(let R=m,M=m+p;R<M;R++){const x=3*r.resolveTriangleIndex(R);for(let C=0;C<3;C++){let I=x+C;I=n?n[I]:I;const L=i.getX(I),F=i.getY(I),z=i.getZ(I);L<v&&(v=L),L>S&&(S=L),F<_&&(_=F),F>E&&(E=F),z<b&&(b=z),z>T&&(T=z)}}return c[u+0]!==v||c[u+1]!==_||c[u+2]!==b||c[u+3]!==S||c[u+4]!==E||c[u+5]!==T?(c[u+0]=v,c[u+1]=_,c[u+2]=b,c[u+3]=S,c[u+4]=E,c[u+5]=T,!0):!1}else{const m=Tt(u),p=Et(u,a);let v=g,_=!1,b=!1;if(e){if(!v){const x=m/Mt+f/an,C=p/Mt+f/an;_=e.has(x),b=e.has(C),v=!_&&!b}}else _=!0,b=!0;const S=v||_,E=v||b;let T=!1;S&&(T=d(m,f,v));let R=!1;E&&(R=d(p,f,v));const M=T||R;if(M)for(let x=0;x<3;x++){const C=m+x,I=p+x,L=c[C],F=c[C+3],z=c[I],G=c[I+3];c[u+x]=L<z?L:z,c[u+x+3]=F>G?F:G}return M}}}function N0(r,e,t,n,i,s,a){at.setBuffer(r._roots[e]),bn(0,at.float32Array,n,s,a)&&qc(0,r,t,n,i,s,a),at.clearBuffer()}function qc(r,e,t,n,i,s,a){const{float32Array:o,uint16Array:c,uint32Array:l}=at,h=r*2;if(vt(h,c)){const u=Ct(r,l),f=zt(h,c);M0(e,t,n,u,f,i,s,a)}else{const u=Tt(r);bn(u,o,n,s,a)&&qc(u,e,t,n,i,s,a);const f=Et(r,l);bn(f,o,n,s,a)&&qc(f,e,t,n,i,s,a)}}const F0=["x","y","z"];function U0(r,e,t,n,i,s){at.setBuffer(r._roots[e]);let a=null;return bn(0,at.float32Array,n,i,s)&&(a=Kc(0,r,t,n,i,s)),at.clearBuffer(),a}function Kc(r,e,t,n,i,s){const{float32Array:a,uint16Array:o,uint32Array:c}=at;let l=r*2;if(vt(l,o)){const d=Ct(r,c),u=zt(l,o);return S0(e,t,n,d,u,i,s)}else{const d=Tl(r,c),u=F0[d],g=n.direction[u]>=0;let y,m;g?(y=Tt(r),m=Et(r,c)):(y=Et(r,c),m=Tt(r));const v=bn(y,a,n,i,s)?Kc(y,e,t,n,i,s):null;if(v){const S=v.point[u];if(g?S<=a[m+d]:S>=a[m+d+3])return v}const b=bn(m,a,n,i,s)?Kc(m,e,t,n,i,s):null;return v&&b?v.distance<=b.distance?v:b:v||b||null}}const _a=new $e,ms=new Pn,gs=new Pn,sr=new Ce,Nd=new Yt,ya=new Yt;function O0(r,e,t,n){at.setBuffer(r._roots[e]);const i=Zc(0,r,t,n);return at.clearBuffer(),i}function Zc(r,e,t,n,i=null){const{float32Array:s,uint16Array:a,uint32Array:o}=at;let c=r*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Nd.set(t.boundingBox.min,t.boundingBox.max,n),i=Nd),vt(c,a)){const h=e.geometry,d=h.index,u=h.attributes.position,f=t.index,g=t.attributes.position,y=Ct(r,o),m=zt(c,a);if(sr.copy(n).invert(),t.boundsTree)return gt(r,s,ya),ya.matrix.copy(sr),ya.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>ya.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=y,b=m+y;_<b;_++)if(Lt(gs,3*e.resolveTriangleIndex(_),d,u),gs.needsUpdate=!0,v.intersectsTriangle(gs))return!0;return!1}});{const p=Wa(t);for(let v=y,_=m+y;v<_;v++){const b=e.resolveTriangleIndex(v);Lt(ms,3*b,d,u),ms.a.applyMatrix4(sr),ms.b.applyMatrix4(sr),ms.c.applyMatrix4(sr),ms.needsUpdate=!0;for(let S=0,E=p*3;S<E;S+=3)if(Lt(gs,S,f,g),gs.needsUpdate=!0,ms.intersectsTriangle(gs))return!0}}}else{const h=Tt(r),d=Et(r,o);return gt(h,s,_a),!!(i.intersectsBox(_a)&&Zc(h,e,t,n,i)||(gt(d,s,_a),i.intersectsBox(_a)&&Zc(d,e,t,n,i)))}}const xa=new Ce,jo=new Yt,rr=new Yt,B0=new w,z0=new w,H0=new w,G0=new w;function V0(r,e,t,n={},i={},s=0,a=1/0){e.boundingBox||e.computeBoundingBox(),jo.set(e.boundingBox.min,e.boundingBox.max,t),jo.needsUpdate=!0;const o=r.geometry,c=o.attributes.position,l=o.index,h=e.attributes.position,d=e.index,u=pn.getPrimitive(),f=pn.getPrimitive();let g=B0,y=z0,m=null,p=null;i&&(m=H0,p=G0);let v=1/0,_=null,b=null;return xa.copy(t).invert(),rr.matrix.copy(xa),r.shapecast({boundsTraverseOrder:S=>jo.distanceToBox(S),intersectsBounds:(S,E,T)=>T<v&&T<a?(E&&(rr.min.copy(S.min),rr.max.copy(S.max),rr.needsUpdate=!0),!0):!1,intersectsRange:(S,E)=>{if(e.boundsTree){const T=e.boundsTree;return T.shapecast({boundsTraverseOrder:R=>rr.distanceToBox(R),intersectsBounds:(R,M,x)=>x<v&&x<a,intersectsRange:(R,M)=>{for(let x=R,C=R+M;x<C;x++){const I=T.resolveTriangleIndex(x);Lt(f,3*I,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let L=S,F=S+E;L<F;L++){const z=r.resolveTriangleIndex(L);Lt(u,3*z,l,c),u.needsUpdate=!0;const G=u.distanceToTriangle(f,g,m);if(G<v&&(y.copy(g),p&&p.copy(m),v=G,_=L,b=x),G<s)return!0}}}})}else{const T=Wa(e);for(let R=0,M=T;R<M;R++){Lt(f,3*R,d,h),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let x=S,C=S+E;x<C;x++){const I=r.resolveTriangleIndex(x);Lt(u,3*I,l,c),u.needsUpdate=!0;const L=u.distanceToTriangle(f,g,m);if(L<v&&(y.copy(g),p&&p.copy(m),v=L,_=x,b=R),L<s)return!0}}}}}),pn.releasePrimitive(u),pn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(y):n.point=y.clone(),n.distance=v,n.faceIndex=_,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(xa),y.applyMatrix4(xa),i.distance=y.sub(i.point).length(),i.faceIndex=b),n)}function Fd(r,e,t){return r===null?null:(r.point.applyMatrix4(e.matrixWorld),r.distance=r.point.distanceTo(t.ray.origin),r.object=e,r)}const Ma=new Yt,Sa=new Mi,Ud=new w,Od=new Ce,Bd=new w,Xo=["getX","getY","getZ"];class Tr extends h0{static serialize(e,t={}){t={cloneBuffers:!0,...t};const n=e.geometry,i=e._roots,s=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=i.map(c=>c.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=s?s.slice():null):(o.roots=i,o.index=a?a.array:null,o.indirectBuffer=s),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};const{index:i,roots:s,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));const o=new Tr(t,{...n,[Sl]:!0});if(o._roots=s,o._indirectBuffer=a||null,n.setIndex){const l=t.getIndex();if(l===null){const h=new bt(e.index,1,!1);t.setIndex(h)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return o;function c(l){for(let h=0;h<l.length;h++){const d=l[h],u=new Uint32Array(d),f=new Uint16Array(d);for(let g=0,y=d.byteLength/an;g<y;g++){const m=Mt*g,p=2*m;vt(p,f)||(u[m+6]=u[m+6]/Mt-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,l=(s?s[e]:e)*3;let h=l+0,d=l+1,u=l+2;o&&(h=o[h],d=o[d],u=o[u]);for(let f=0;f<3;f++){const g=a[Xo[f]](h),y=a[Xo[f]](d),m=a[Xo[f]](u);let p=g;y<p&&(p=y),m<p&&(p=m);let v=g;y>v&&(v=y),m>v&&(v=m),t[n+f]=p,t[n+f+3]=v}return t}computePrimitiveBounds(e,t,n){const i=this.geometry,s=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,c=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=a.array,h=a.offset||0;let d=3;a.isInterleavedBufferAttribute&&(d=a.data.stride);const u=["getX","getY","getZ"],f=n.offset;for(let g=e,y=e+t;g<y;g++){const p=(s?s[g]:g)*3,v=(g-f)*6;let _=p+0,b=p+1,S=p+2;o&&(_=o[_],b=o[b],S=o[S]),c||(_=_*d+h,b=b*d+h,S=S*d+h);for(let E=0;E<3;E++){let T,R,M;c?(T=a[u[E]](_),R=a[u[E]](b),M=a[u[E]](S)):(T=l[_+E],R=l[b+E],M=l[S+E]);let x=T;R<x&&(x=R),M<x&&(x=M);let C=T;R>C&&(C=R),M>C&&(C=M);const I=(C-x)/2,L=E*2;n[v+L+0]=x+I,n[v+L+1]=I+(Math.abs(x)+I)*Da}}return n}raycastObject3D(e,t,n=[]){const{material:i}=e;if(i===void 0)return;Od.copy(e.matrixWorld).invert(),Sa.copy(t.ray).applyMatrix4(Od),Bd.setFromMatrixScale(e.matrixWorld),Ud.copy(Sa.direction).multiply(Bd);const s=Ud.length(),a=t.near/s,o=t.far/s;if(t.firstHitOnly===!0){let c=this.raycastFirst(Sa,i,a,o);c=Fd(c,e,t),c&&n.push(c)}else{const c=this.raycast(Sa,i,a,o);for(let l=0,h=c.length;l<h;l++){const d=Fd(c[l],e,t);d&&n.push(d)}}return n}refit(e=null){return(this.indirect?k0:x0)(this,e)}raycast(e,t=Rn,n=0,i=1/0){const s=this._roots,a=[],o=this.indirect?N0:E0;for(let c=0,l=s.length;c<l;c++)o(this,c,t,e,a,n,i);return a}raycastFirst(e,t=Rn,n=0,i=1/0){const s=this._roots;let a=null;const o=this.indirect?U0:w0;for(let c=0,l=s.length;c<l;c++){const h=o(this,c,t,e,n,i);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(e,t){let n=!1;const i=this._roots,s=this.indirect?O0:R0;for(let a=0,o=i.length;a<o&&(n=s(this,a,e,t),!n);a++);return n}shapecast(e){const t=pn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?T0:y0});return pn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:s}=n;const a=pn.getPrimitive(),o=this.geometry.index,c=this.geometry.attributes.position,l=pn.getPrimitive(),h=e.geometry.index,d=e.geometry.attributes.position;if(s){if(!(e instanceof Tr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const u=(f,g,y,m,p,v,_,b)=>{for(let S=y,E=y+m;S<E;S++){const T=e.resolveTriangleIndex(S);Lt(l,T*3,h,d),l.a.applyMatrix4(t),l.b.applyMatrix4(t),l.c.applyMatrix4(t),l.needsUpdate=!0;for(let R=f,M=f+g;R<M;R++){const x=this.resolveTriangleIndex(R);if(Lt(a,x*3,o,c),a.needsUpdate=!0,s(a,l,x,T,p,v,_,b))return!0}}return!1};if(i){const f=i;i=function(g,y,m,p,v,_,b,S){return f(g,y,m,p,v,_,b,S)?!0:u(g,y,m,p,v,_,b,S)}}else i=u}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Ma.set(e.min,e.max,t),Ma.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ma.intersectsBox(n),intersectsTriangle:n=>Ma.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},s=0,a=1/0){return(this.indirect?V0:I0)(this,e,t,n,i,s,a)}closestPointToPoint(e,t={},n=0,i=1/0){return m0(this,e,t,n,i)}}const Pl=[{id:"main_entrance",label:"Ana Giriş (Dış Avlu Eşiği)",subtitle:"NorthPortal iç eşiğinden (Passage_02) avluya ve Şadırvana ilk bakış",floorElement:"Passage_02",positionIfc:[55.83,-29.69,-2.22],lookAtIfc:[19.18,-10.87,1.5]},{id:"porphyry_axis",label:"Porfir Sütunlar Arası (C18–C20)",subtitle:"Bordo porfir sütunlar arasından Şadırvan ve Son Cemaat Yeri aksı",floorElement:"Passage_02",positionIfc:[52.36,-28,-2.23],lookAtIfc:[17.83,-10.21,1.8]},{id:"courtyard_center",label:"Avlu Merkezi",subtitle:"Dört revak kanadı ve 28 kubbenin panoramik avlu görünümü",floorElement:"Ground_Courtyard",positionIfc:[39.48,-29.73,-2.24],lookAtIfc:[20.98,-11.74,2.2]},{id:"fountain_around",label:"Şadırvan Çevresi",subtitle:"Merkez Şadırvan (Fountain_01) mermer cephe ve yıldız bronz şebekeleri",floorElement:"Ground_Courtyard",positionIfc:[44.11,-16.3,-2.24],lookAtIfc:[37.93,-20.67,-.5]},{id:"son_cemaat",label:"Son Cemaat Yeri (Ana Taçkapı)",subtitle:"MainPortal mukarnas kavsara, Hasan Çelebi kitabesi ve İznik çinileri",floorElement:"Passage_01",positionIfc:[23.27,-12.52,-2.24],lookAtIfc:[17.06,-9.51,2.4]},{id:"west_portico",label:"Batı Revak Koridoru",subtitle:"Yükseltilmiş batı revak platformu ve almaşık kemer dizisi",floorElement:"Ground_Portico_06",positionIfc:[36.01,-47.17,-1.68],lookAtIfc:[11.73,-35.38,1.4]},{id:"east_portico",label:"Doğu Revak Koridoru",subtitle:"Yükseltilmiş doğu revak platformu ve sütunlu revak aksı",floorElement:"Ground_Portico_07",positionIfc:[58.29,-1.29,-1.72],lookAtIfc:[34,10.5,1.4]}],zd=Pl[0],$0=-30.15,W0=27.45,j0=-65.55,X0=-20.15;class sn{static EYE_HEIGHT_M=1.65;static WALK_SPEED_MPS=1.5;static PLAYER_RADIUS_M=.36;static MAX_STEP_UP_M=.65;static GRAVITY_MPS2=9.81;walkableBvh=null;obstacleBvh=null;walkableGeom=null;obstacleGeom=null;stats={walkableMeshCount:0,walkableTriangles:0,obstacleMeshCount:0,obstacleTriangles:0,buildTimeMs:0,overlaysExcluded:!0};footPos=new w;smoothEyeY=0;lastSafeFootPos=new w;velocityY=0;grounded=!0;yaw=0;pitch=0;active=!1;pointerLocked=!1;lastCollisionLabel=null;currentFloorName="Passage_02";keys=new Set;dragLooking=!1;lastDragX=0;lastDragY=0;virtualForward=0;virtualRight=0;tmpRay=new Mi;tmpVecA=new w;tmpForward=new w;tmpRight=new w;tmpMove=new w;tmpSphereCenter=new w;tmpClosest={point:new w,distance:0,faceIndex:0};tmpEuler=new gn(0,0,0,"YXZ");domElement;onPointerLockChange;onExitWalkRequest;boundKeyDown;boundKeyUp;boundPointerMove;boundPointerLockChange;boundBlur;constructor(e,t={}){this.domElement=e,this.onPointerLockChange=t.onPointerLockChange,this.onExitWalkRequest=t.onExitWalkRequest,this.boundKeyDown=n=>this.handleKeyDown(n),this.boundKeyUp=n=>this.handleKeyUp(n),this.boundPointerMove=n=>this.handlePointerMove(n),this.boundPointerLockChange=()=>this.handlePointerLockChange(),this.boundBlur=()=>{this.keys.clear(),this.virtualForward=0,this.virtualRight=0},window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp),window.addEventListener("pointermove",this.boundPointerMove),document.addEventListener("pointerlockchange",this.boundPointerLockChange),window.addEventListener("blur",this.boundBlur)}buildCollisionWorld(e,t){const n=performance.now();this.disposeBvh();const i=[],s=[];let a=0,o=0;for(const[c,l]of e.entries()){const h=t.getById(c);if(!h||l.userData?.is_toggleable_overlay===!0)continue;const d=h.name,u=d.toLowerCase();l.updateWorldMatrix(!0,!0);const f=new $e().setFromObject(l),g=f.min.y,y=f.max.y,m=(d==="Ground_Courtyard"||d.startsWith("Ground_Portico_")||d.startsWith("Passage_")||d.startsWith("Courtyard_Portico_Steps_"))&&y<0,p=!m&&g<.6&&y>-1.8&&(h.category==="columns"||d==="Fountain_01"||h.category==="walls"||h.category==="doors"||h.category==="portals"&&!u.includes("vault")&&!u.includes("arch"));if(!m&&!p)continue;const v=m?i:s;let _=!1;l.updateWorldMatrix(!0,!0),l.traverse(b=>{if(!b.isMesh)return;const S=b,E=S.geometry,T=E.getAttribute("position");if(!T)return;const R=S.matrixWorld,M=E.getIndex(),x=this.tmpVecA,C=new w,I=new w,L=(F,z,G)=>{if(!m){const j=Math.min(F.y,z.y,G.y),H=Math.max(F.y,z.y,G.y);if(j>.9||H<-2.6)return}v.push(F.x,F.y,F.z,z.x,z.y,z.z,G.x,G.y,G.z)};if(M){const F=M.array;for(let z=0;z+2<F.length;z+=3)x.fromBufferAttribute(T,F[z]).applyMatrix4(R),C.fromBufferAttribute(T,F[z+1]).applyMatrix4(R),I.fromBufferAttribute(T,F[z+2]).applyMatrix4(R),L(x,C,I)}else for(let F=0;F+2<T.count;F+=3)x.fromBufferAttribute(T,F).applyMatrix4(R),C.fromBufferAttribute(T,F+1).applyMatrix4(R),I.fromBufferAttribute(T,F+2).applyMatrix4(R),L(x,C,I);_=!0}),_&&(m?a+=1:o+=1)}return i.length>=9&&(this.walkableGeom=new nt,this.walkableGeom.setAttribute("position",new _t(i,3)),this.walkableBvh=new Tr(this.walkableGeom,{targetLeafSize:12})),s.length>=9&&(this.obstacleGeom=new nt,this.obstacleGeom.setAttribute("position",new _t(s,3)),this.obstacleBvh=new Tr(this.obstacleGeom,{targetLeafSize:12})),this.stats={walkableMeshCount:a,walkableTriangles:Math.floor(i.length/9),obstacleMeshCount:o,obstacleTriangles:Math.floor(s.length/9),buildTimeMs:Math.round((performance.now()-n)*10)/10,overlaysExcluded:!0},this.teleportToStop(zd),this.stats}getStats(){return{...this.stats}}setActive(e,t){this.active=e,this.keys.clear(),this.dragLooking=!1,e?t&&this.syncCamera(t):this.exitPointerLock()}isActive(){return this.active}isPointerLocked(){return this.pointerLocked}requestPointerLock(){if(this.active)try{const e=this.domElement.requestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}}beginDragLook(e,t){this.dragLooking=!0,this.lastDragX=e,this.lastDragY=t}endDragLook(){this.dragLooking=!1}resetToStart(e){const t=this.teleportToStop(zd);return e&&this.syncCamera(e),t}teleportToStop(e,t){const n=this.safeTeleportToIfcXY(e.positionIfc[0],e.positionIfc[1],e.lookAtIfc);return n.ok&&(this.currentFloorName=e.floorElement,t&&this.syncCamera(t)),n}teleportToStopById(e,t){const n=Pl.find(i=>i.id===e);return n?this.teleportToStop(n,t):{ok:!1,reason:"Geçersiz gezi durağı."}}safeTeleportToIfcXY(e,t,n){const i=(o,c)=>{if(!this.isInsideCourtyardBounds(o,c))return{ok:!1};const l=o,h=-c,d=this.sampleFloorY(l,h,1.5);if(d===null)return{ok:!1};const u=new w(l,d,h);return this.hasObstacleOverlap(u,sn.PLAYER_RADIUS_M+.04)?{ok:!1}:{ok:!0,footGlb:u,floorZ:d}};let s=i(e,t);if(!s.ok){const o=[.55,1.05];for(const c of o){for(let l=0;l<8;l++){const h=l*Math.PI/4,d=i(e+Math.cos(h)*c,t+Math.sin(h)*c);if(d.ok){s=d;break}}if(s.ok)break}}if(!s.ok||!s.footGlb)return{ok:!1,reason:"Seçilen nokta yürüyüş alanı dışında veya engel (duvar/sütun/şadırvan) içinde."};if(this.footPos.copy(s.footGlb),this.lastSafeFootPos.copy(s.footGlb),this.smoothEyeY=this.footPos.y+sn.EYE_HEIGHT_M,this.velocityY=0,this.grounded=!0,this.lastCollisionLabel=null,this.currentFloorName=this.footPos.y>-1.95?"Revak Platformu":"Avlu / Geçit Zemini",n){const o=Bt(n),c=new w(this.footPos.x,this.smoothEyeY,this.footPos.z),l=o.sub(c).normalize();this.yaw=Math.atan2(-l.x,-l.z),this.pitch=fi.clamp(Math.asin(fi.clamp(l.y,-.99,.99)),-1.25,1.35)}return{ok:!0,positionIfc:En(new w(this.footPos.x,this.smoothEyeY,this.footPos.z)),floorZIfc:s.floorZ}}applyManualInput(e,t,n,i){return this.stepPhysics(e,t,n),i&&this.syncCamera(i),this.getTelemetry()}setVirtualInput(e,t){this.virtualForward=e,this.virtualRight=t}update(e,t){if(!this.active)return;const n=Math.min(Math.max(e,.001),.05);let i=this.virtualForward,s=this.virtualRight;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(s+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(s-=1),this.stepPhysics(i,s,n),this.syncCamera(t)}stepPhysics(e,t,n){if(this.lastCollisionLabel=null,e!==0||t!==0){this.tmpForward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),this.tmpRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize(),this.tmpMove.set(0,0,0),this.tmpMove.addScaledVector(this.tmpForward,e),this.tmpMove.addScaledVector(this.tmpRight,t),this.tmpMove.lengthSq()>1e-6&&this.tmpMove.normalize().multiplyScalar(sn.WALK_SPEED_MPS*n);const o=Math.max(1,Math.ceil(this.tmpMove.length()/.12)),c=this.tmpMove.clone().divideScalar(o);for(let l=0;l<o;l++){const h=this.footPos.clone().add(c),[d,u]=En(h);if(!this.isInsideCourtyardBounds(d,u)){this.lastCollisionLabel="Avlu sınırı";break}this.resolveObstacleCollisions(h)&&(this.lastCollisionLabel="Mimari engel (duvar / sütun / şadırvan)");const g=this.sampleFloorY(h.x,h.z,this.footPos.y+sn.MAX_STEP_UP_M);if(g===null){this.lastCollisionLabel="Yürünemez kenar / boşluk";break}if(g-this.footPos.y>sn.MAX_STEP_UP_M){this.lastCollisionLabel="Yüksek basamak / engel";break}this.footPos.x=h.x,this.footPos.z=h.z}}const i=this.sampleFloorY(this.footPos.x,this.footPos.z,this.footPos.y+sn.MAX_STEP_UP_M);if(i!==null){const o=i-this.footPos.y;o>=-.06&&o<=sn.MAX_STEP_UP_M?(this.footPos.y=i,this.velocityY=0,this.grounded=!0):o<-.06&&(this.velocityY-=sn.GRAVITY_MPS2*n,this.footPos.y+=this.velocityY*n,this.footPos.y<=i?(this.footPos.y=i,this.velocityY=0,this.grounded=!0):this.grounded=!1),this.lastSafeFootPos.copy(this.footPos),this.currentFloorName=this.footPos.y>-1.95?"Revak Platformu":"Avlu / Geçit Zemini"}else this.footPos.copy(this.lastSafeFootPos),this.velocityY=0,this.grounded=!0,this.lastCollisionLabel="Güvenli konuma geri alındı";const s=this.footPos.y+sn.EYE_HEIGHT_M,a=1-Math.exp(-14*n);this.smoothEyeY=fi.lerp(this.smoothEyeY,s,a),Math.abs(this.smoothEyeY-s)<.002&&(this.smoothEyeY=s)}sampleFloorY(e,t,n){if(!this.walkableBvh)return null;this.tmpRay.origin.set(e,n,t),this.tmpRay.direction.set(0,-1,0);const i=this.walkableBvh.raycastFirst(this.tmpRay,kt,0,4.5);return i?i.point.y:null}hasObstacleOverlap(e,t){if(!this.obstacleBvh)return!1;const n=[.68,1.15,1.52];for(const i of n){this.tmpSphereCenter.set(e.x,e.y+i,e.z);const s=this.obstacleBvh.closestPointToPoint(this.tmpSphereCenter,this.tmpClosest,0,t);if(s&&s.distance<t)return!0}return!1}resolveObstacleCollisions(e){if(!this.obstacleBvh)return!1;const t=sn.PLAYER_RADIUS_M,n=[.68,1.15,1.52];let i=!1;for(let s=0;s<4;s++){let a=!1;for(const o of n){this.tmpSphereCenter.set(e.x,e.y+o,e.z);const c=this.obstacleBvh.closestPointToPoint(this.tmpSphereCenter,this.tmpClosest,0,t);if(c&&c.distance<t){const l=this.tmpSphereCenter.x-c.point.x,h=this.tmpSphereCenter.z-c.point.z,d=Math.hypot(l,h);if(d>1e-5){const u=t-d+.002;e.x+=l/d*u,e.z+=h/d*u,a=!0,i=!0}}}if(!a)break}return i}isInsideCourtyardBounds(e,t){const[n,i]=zx(e,t,0);return n>=$0&&n<=W0&&i>=j0&&i<=X0}syncCamera(e){e.position.set(this.footPos.x,this.smoothEyeY,this.footPos.z),this.tmpEuler.set(this.pitch,this.yaw,0,"YXZ"),e.quaternion.setFromEuler(this.tmpEuler),Math.abs(e.fov-62)>.5&&(e.fov=62,e.updateProjectionMatrix())}getLookTargetGlb(){const e=new w(0,0,-1).applyEuler(new gn(this.pitch,this.yaw,0,"YXZ"));return new w(this.footPos.x,this.smoothEyeY,this.footPos.z).addScaledVector(e,10)}getTelemetry(){return{footZIfc:Math.round(this.footPos.y*1e3)/1e3,eyeZIfc:Math.round(this.smoothEyeY*1e3)/1e3,floorName:this.currentFloorName,grounded:this.grounded,pointerLocked:this.pointerLocked,speedMps:sn.WALK_SPEED_MPS,lastCollision:this.lastCollisionLabel}}getPositionIfc(){return En(new w(this.footPos.x,this.smoothEyeY,this.footPos.z))}handleKeyDown(e){if(!this.active)return;const t=e.target?.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)?(this.keys.add(e.code),e.preventDefault()):e.code==="Escape"&&(this.pointerLocked?this.exitPointerLock():this.onExitWalkRequest?.()))}handleKeyUp(e){this.keys.delete(e.code)}handlePointerMove(e){if(!this.active)return;const t=e.pointerType==="touch"?.0042:.0022;if(this.pointerLocked)this.yaw-=e.movementX*t,this.pitch=fi.clamp(this.pitch-e.movementY*t,-1.35,1.42);else if(this.dragLooking){const n=e.clientX-this.lastDragX,i=e.clientY-this.lastDragY;this.lastDragX=e.clientX,this.lastDragY=e.clientY,this.yaw-=n*t*1.15,this.pitch=fi.clamp(this.pitch-i*t*1.15,-1.35,1.42)}}handlePointerLockChange(){this.pointerLocked=document.pointerLockElement===this.domElement,this.onPointerLockChange?.(this.pointerLocked)}disposeBvh(){this.walkableGeom&&(this.walkableGeom.dispose(),this.walkableGeom=null),this.obstacleGeom&&(this.obstacleGeom.dispose(),this.obstacleGeom=null),this.walkableBvh=null,this.obstacleBvh=null}dispose(){window.removeEventListener("keydown",this.boundKeyDown),window.removeEventListener("keyup",this.boundKeyUp),window.removeEventListener("pointermove",this.boundPointerMove),document.removeEventListener("pointerlockchange",this.boundPointerLockChange),window.removeEventListener("blur",this.boundBlur),this.disposeBvh()}}class Y0{slotsById=new Map;pubIdBySubId=new Map;registerColumns(e,t){this.slotsById.clear(),this.pubIdBySubId.clear();let n=0;for(const i of Object.values(t.columns_by_id)){const s=e.get(i.pub_id);if(!s)continue;let a=null;s.traverse(h=>{!a&&h.isMesh&&(a=h)});const o=a;if(!o)continue;const c=new $e().setFromObject(o),l={entry:i,sourceMesh:o,yMin:c.min.y,yMax:Math.max(c.max.y,c.min.y+.01),partitioned:!1,bands:[],bandById:new Map};this.slotsById.set(i.pub_id,l);for(const h of i.subcomponents)this.pubIdBySubId.set(h.semantic_id,i.pub_id);n+=1}return n}hasColumn(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}ensurePartitioned(e){if(e.partitioned)return!0;const t=e.sourceMesh;t.updateWorldMatrix(!0,!1);const n=t.geometry,i=n.getAttribute("position"),s=n.getIndex();if(!i||!s)return!1;const a=t.matrixWorld,o=new w,c=new w,l=new w,h=e.entry.subcomponents,d=h.length,u=h.map(()=>[]),f=h.map(()=>new $e),g=Math.floor(s.count/3),y=e.yMax-e.yMin;for(let m=0;m<g;m++){const p=s.getX(m*3),v=s.getX(m*3+1),_=s.getX(m*3+2);o.fromBufferAttribute(i,p).applyMatrix4(a),c.fromBufferAttribute(i,v).applyMatrix4(a),l.fromBufferAttribute(i,_).applyMatrix4(a);const b=((o.y+c.y+l.y)/3-e.yMin)/y;let S=d-1;for(let E=0;E<d;E++){const T=h[E];if(E===0){if(b<=T.h_norm_max){S=0;break}}else if(E===d-1){S=d-1;break}else if(b>T.h_norm_min&&b<=T.h_norm_max){S=E;break}}u[S].push(p,v,_),f[S].expandByPoint(o),f[S].expandByPoint(c),f[S].expandByPoint(l)}e.bands=[],e.bandById.clear();for(let m=0;m<d;m++){const p=new Uint32Array(u[m]),v={record:h[m],indices:p,worldBox:f[m]};e.bands.push(v),e.bandById.set(h[m].semantic_id,v)}return e.partitioned=!0,!0}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=n.entry.subcomponents,s=(t.point.y-n.yMin)/(n.yMax-n.yMin);for(let c=0;c<i.length;c++){const l=i[c];if(c===0){if(s<=l.h_norm_max)return i[0]}else if(c===i.length-1){if(s>l.h_norm_min)return i[c]}else if(s>l.h_norm_min&&s<=l.h_norm_max)return i[c]}let a=i[0],o=1/0;for(const c of i){const l=(c.h_norm_min+c.h_norm_max)*.5,h=Math.abs(s-l);h<o&&(o=h,a=c)}return a}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);return i?i.worldBox.clone():null}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const s=n.sourceMesh.geometry,a=s.getAttribute("position"),o=s.getAttribute("normal");if(!a)return null;const c=new nt;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new bt(i.indices,1));const l=new Pe(i.record.highlight_color_hex||"#d48a28"),h=new xi({name:`Highlight_${e}`,color:l,emissive:l,emissiveIntensity:.72,roughness:.35,metalness:.1,transparent:!0,opacity:.46,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new Ze(c,h);d.name=`SubHighlight_${e}`,d.renderOrder=5,d.raycast=()=>{},n.sourceMesh.updateWorldMatrix(!0,!1),d.matrixAutoUpdate=!1,d.matrix.copy(n.sourceMesh.matrixWorld),d.matrixWorld.copy(n.sourceMesh.matrixWorld);const u=i.worldBox.clone(),f=new Va(u,l);return f.raycast=()=>{},{mesh:d,outline:f,box:u,dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),h.dispose(),f.dispose()}}}}class q0{slotsById=new Map;pubIdBySubId=new Map;meshRoleByObj=new Map;registerPilotDomes(e,t){this.slotsById.clear(),this.pubIdBySubId.clear(),this.meshRoleByObj.clear();let n=0;for(const i of Object.values(t.pilot_domes_by_id)){const s=e.get(i.pub_id);if(!s)continue;const a=[];if(s.traverse(d=>{d.isMesh&&a.push(d)}),a.length===0)continue;let o=a[0],c=a[a.length>1?1:0];for(const d of a){const f=((Array.isArray(d.material)?d.material[0]:d.material)?.name||"").toLowerCase();f.includes("lead")?o=d:(f.includes("plaster")||f.includes("horasan")||f.includes("kalemisi"))&&(c=d)}const l=new $e().setFromObject(o),h={entry:i,outerMesh:o,innerMesh:c,outerYMin:l.min.y,outerYMax:Math.max(l.max.y,l.min.y+.01),partitioned:!1,bandById:new Map};this.slotsById.set(i.pub_id,h),this.meshRoleByObj.set(o,{pubId:i.pub_id,slotIndex:0}),c!==o&&this.meshRoleByObj.set(c,{pubId:i.pub_id,slotIndex:1});for(const d of i.subcomponents)this.pubIdBySubId.set(d.semantic_id,i.pub_id);n+=1}return n}hasPilotDome(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=this.meshRoleByObj.get(t.object);let s=i?i.slotIndex:0;if(n.outerMesh===n.innerMesh&&t.face&&typeof t.face.materialIndex=="number"&&(s=t.face.materialIndex===1?1:0),s===1)return n.entry.subcomponents.find(l=>l.mesh_slot_index===1&&l.component_kind==="web_semantic_subcomponent")??n.entry.subcomponents[0];const a=(t.point.y-n.outerYMin)/(n.outerYMax-n.outerYMin),o=n.entry.subcomponents.find(l=>l.semantic_id.endsWith("_SEATING_ZONE")),c=n.entry.subcomponents.find(l=>l.semantic_id.endsWith("_OUTER_LEAD"));return o&&a<=n.entry.seating_max_frac+.005?o:c??n.entry.subcomponents[0]}ensurePartitioned(e){if(e.partitioned)return!0;e.bandById.clear();const t=e.outerMesh,n=e.innerMesh;t.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!1);const i=t.geometry,s=i.getAttribute("position"),a=i.getIndex();if(!s||!a)return!1;const o=e.entry.subcomponents.find(M=>M.semantic_id.endsWith("_SEATING_ZONE")),c=e.entry.subcomponents.find(M=>M.semantic_id.endsWith("_OUTER_LEAD")),l=e.entry.seating_max_frac||.14,h=e.outerYMax-e.outerYMin,d=[],u=[],f=new $e,g=new $e,y=new w,m=new w,p=new w,v=t.matrixWorld,_=Math.floor(a.count/3);for(let M=0;M<_;M++){const x=a.getX(M*3),C=a.getX(M*3+1),I=a.getX(M*3+2);y.fromBufferAttribute(s,x).applyMatrix4(v),m.fromBufferAttribute(s,C).applyMatrix4(v),p.fromBufferAttribute(s,I).applyMatrix4(v),((y.y+m.y+p.y)/3-e.outerYMin)/h<=l?(u.push(x,C,I),g.expandByPoint(y).expandByPoint(m).expandByPoint(p)):(d.push(x,C,I),f.expandByPoint(y).expandByPoint(m).expandByPoint(p))}c&&e.bandById.set(c.semantic_id,{record:c,sourceMesh:t,indices:new Uint32Array(d),worldBox:f}),o&&e.bandById.set(o.semantic_id,{record:o,sourceMesh:t,indices:new Uint32Array(u),worldBox:g});const b=n.geometry,S=b.getAttribute("position"),E=b.getIndex();if(!S||!E)return!1;const T=new Uint32Array(E.count);for(let M=0;M<E.count;M++)T[M]=E.getX(M);const R=new $e().setFromObject(n);for(const M of e.entry.subcomponents)M.mesh_slot_index===1&&e.bandById.set(M.semantic_id,{record:M,sourceMesh:n,indices:T,worldBox:R.clone()});return e.partitioned=!0,!0}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);return i?i.worldBox.clone():null}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const s=i.sourceMesh.geometry,a=s.getAttribute("position"),o=s.getAttribute("normal");if(!a)return null;const c=new nt;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new bt(i.indices,1));const l=new Pe(i.record.highlight_color_hex||"#2563eb"),h=new xi({name:`DomeHighlight_${e}`,color:l,emissive:l,emissiveIntensity:.65,roughness:.35,metalness:.1,transparent:!0,opacity:.44,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=new Ze(c,h);d.name=`DomeSubHighlight_${e}`,d.renderOrder=5,d.raycast=()=>{},i.sourceMesh.updateWorldMatrix(!0,!1),d.matrixAutoUpdate=!1,d.matrix.copy(i.sourceMesh.matrixWorld),d.matrixWorld.copy(i.sourceMesh.matrixWorld);const u=i.worldBox.clone(),f=new Va(u,l);return f.raycast=()=>{},{mesh:d,outline:f,box:u,dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),h.dispose(),f.dispose()}}}}class K0{slotsById=new Map;pubIdBySubId=new Map;registerPilots(e,t){this.slotsById.clear(),this.pubIdBySubId.clear();let n=0;for(const i of Object.values(t.elements_by_id)){const s=e.get(i.pub_id);if(!s)continue;let a=null;if(s.traverse(u=>{!a&&u.isMesh&&(a=u)}),!a)continue;const o=new $e().setFromObject(a),c=o.max.x-o.min.x,l=o.max.z-o.min.z,h=Math.max(.5*Math.max(c,l),.5),d={entry:i,mesh:a,bbox:o,halfSpan:h,partitioned:!1,bandById:new Map};this.slotsById.set(i.pub_id,d);for(const u of i.subcomponents)this.pubIdBySubId.set(u.semantic_id,i.pub_id);n+=1}return n}hasPilot(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=n.entry.partition_params,s=Math.max(n.bbox.max.y-n.bbox.min.y,.01),a=(t.point.y-n.bbox.min.y)/s;if(n.entry.element_kind==="pendentive"){const p=Number(i.lower_seat_max_frac??.25),v=Number(i.upper_ring_min_frac??.8);return a<=p?n.entry.subcomponents.find(_=>_.semantic_id.endsWith("_LOWER_SEAT"))??n.entry.subcomponents[0]:a>=v?n.entry.subcomponents.find(_=>_.semantic_id.endsWith("_UPPER_RING"))??n.entry.subcomponents[0]:n.entry.subcomponents.find(_=>_.semantic_id.endsWith("_SPHERICAL_BODY"))??n.entry.subcomponents[0]}const o=i.span_axis_xy??[1,0],c=Number(i.springing_max_frac??.2),l=Number(i.keystone_half_frac??.12),h=Number(i.keystone_min_frac??.72),d=Number(i.intrados_nz_threshold??-.35),u=(n.bbox.min.x+n.bbox.max.x)*.5,f=-((n.bbox.min.z+n.bbox.max.z)*.5),g=t.point.x,y=-t.point.z,m=Math.abs((g-u)*o[0]+(y-f)*o[1])/n.halfSpan;return a<=c?n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_SPRINGING"))??n.entry.subcomponents[0]:m<=l&&a>=h?n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_KEYSTONE"))??n.entry.subcomponents[0]:t.face&&t.face.normal.clone().transformDirection(t.object.matrixWorld).normalize().y<d?n.entry.subcomponents.find(v=>v.semantic_id.endsWith("_INTRADOS"))??n.entry.subcomponents[0]:n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_BODY"))??n.entry.subcomponents[0]}ensurePartitioned(e){if(e.partitioned)return!0;e.bandById.clear();const t=e.mesh;t.updateWorldMatrix(!0,!1);const n=t.geometry,i=n.getAttribute("position"),s=n.getAttribute("uv"),a=n.getIndex();if(!i||!a)return!1;const o=t.matrixWorld,c=new w,l=new w,h=new w,d=new w,u=new w,f=new w,g=new Map;for(const _ of e.entry.subcomponents)g.set(_.semantic_id,{indices:[],box:new $e});const y=(_,b,S,E)=>{if(!_)return;const T=g.get(_);T&&(T.indices.push(b,S,E),T.box.expandByPoint(c).expandByPoint(l).expandByPoint(h))},m=e.entry.partition_params,p=Math.floor(a.count/3),v=Math.max(e.bbox.max.y-e.bbox.min.y,.01);if(e.entry.element_kind==="pendentive"){const _=Number(m.lower_seat_max_frac??.25),b=Number(m.upper_ring_min_frac??.8),S=e.entry.subcomponents.find(R=>R.semantic_id.endsWith("_LOWER_SEAT"))?.semantic_id,E=e.entry.subcomponents.find(R=>R.semantic_id.endsWith("_SPHERICAL_BODY"))?.semantic_id,T=e.entry.subcomponents.find(R=>R.semantic_id.endsWith("_UPPER_RING"))?.semantic_id;for(let R=0;R<p;R++){const M=a.getX(R*3),x=a.getX(R*3+1),C=a.getX(R*3+2);c.fromBufferAttribute(i,M).applyMatrix4(o),l.fromBufferAttribute(i,x).applyMatrix4(o),h.fromBufferAttribute(i,C).applyMatrix4(o);const I=((c.y+l.y+h.y)/3-e.bbox.min.y)/v;I<=_?y(S,M,x,C):I>=b?y(T,M,x,C):y(E,M,x,C)}}else{const _=m.span_axis_xy??[1,0],b=Number(m.springing_max_frac??.2),S=Number(m.keystone_half_frac??.12),E=Number(m.keystone_min_frac??.72),T=Number(m.intrados_nz_threshold??-.35),R=Number(m.pbr_u_stripes_per_unit??6),M=Number(m.pbr_red_phase_threshold??.509),x=(e.bbox.min.x+e.bbox.max.x)*.5,C=-((e.bbox.min.z+e.bbox.max.z)*.5),I=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_SPRINGING"))?.semantic_id,L=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_KEYSTONE"))?.semantic_id,F=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_INTRADOS"))?.semantic_id,z=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_BODY"))?.semantic_id,G=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_PBR_LIGHT_STONE"))?.semantic_id,j=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_PBR_RED_STONE"))?.semantic_id;for(let H=0;H<p;H++){const Q=a.getX(H*3),ae=a.getX(H*3+1),me=a.getX(H*3+2);c.fromBufferAttribute(i,Q).applyMatrix4(o),l.fromBufferAttribute(i,ae).applyMatrix4(o),h.fromBufferAttribute(i,me).applyMatrix4(o);const Ae=(c.x+l.x+h.x)/3,Fe=((c.y+l.y+h.y)/3-e.bbox.min.y)/v,Y=-(c.z+l.z+h.z)/3,te=Math.abs((Ae-x)*_[0]+(Y-C)*_[1])/e.halfSpan;d.subVectors(l,c),u.subVectors(h,c),f.crossVectors(d,u).normalize(),Fe<=b?y(I,Q,ae,me):te<=S&&Fe>=E?y(L,Q,ae,me):f.y<T?y(F,Q,ae,me):y(z,Q,ae,me),s&&(((s.getX(Q)+s.getX(ae)+s.getX(me))/3*R%1+1)%1>=M?y(j,Q,ae,me):y(G,Q,ae,me))}}for(const _ of e.entry.subcomponents){const b=g.get(_.semantic_id);!b||b.indices.length===0||e.bandById.set(_.semantic_id,{record:_,sourceMesh:t,indices:new Uint32Array(b.indices),worldBox:b.box})}return e.partitioned=!0,!0}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const s=i.sourceMesh.geometry,a=s.getAttribute("position"),o=s.getAttribute("normal");if(!a)return null;const c=new nt;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new bt(i.indices,1));const l=new Pe(i.record.highlight_color_hex),h=new xi({color:l,emissive:l,emissiveIntensity:.58,roughness:.38,metalness:.06,transparent:!0,opacity:i.record.component_kind==="pbr_texture_layer"?.54:.68,side:kt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1}),d=new Ze(c,h);d.name=`__arch_pendentive_sub_hl_${e}`,d.matrixAutoUpdate=!1,i.sourceMesh.updateWorldMatrix(!0,!1),d.matrix.copy(i.sourceMesh.matrixWorld),d.matrixWorld.copy(i.sourceMesh.matrixWorld),d.renderOrder=13;const u=new Va(new $e,l);return u.visible=!1,u.name=`__arch_pendentive_sub_box_${e}`,{mesh:d,outline:u,box:i.worldBox.clone(),dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),h.dispose(),u.dispose()}}}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);return!n||!this.ensurePartitioned(n)?null:n.bandById.get(e)?.worldBox.clone()??null}}class Jt{container;repo;callbacks;renderer;scene;camera;controls;pmrem;envRT;modelRoot=null;physicalNodes=new Map;overlayNodes=new Map;nodeToPubId=new Map;nodeToOverlay=new Map;categoryVisibility=new Map;overlayVisibility=new Map;navigationMode="orbit";isolatedId=null;fpv;columnResolver=new Y0;domeResolver=new q0;archPendResolver=new K0;subHighlight=null;lastCrosshairCheck=0;lastCrosshairLabel=null;lastHoverTime=0;prevFrameTime=performance.now();boundWalkShortcutKeyDown;measurements;dome05InnerMeshMap=new Map;selectedTarget=null;highlightMeshBackup=new Map;highlightOutline=null;raycaster=new eg;pointerNdc=new se;pointerDownPos={x:0,y:0};tween=null;animId=0;frameCount=0;lastFpsSample=performance.now();currentFps=60;lastTelemetryEmit=0;resizeObserver;constructor(e,t,n={}){this.container=e,this.repo=t,this.callbacks=n;const i=Math.max(e.clientWidth,300),s=Math.max(e.clientHeight,240);this.renderer=new Oy({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(i,s),this.renderer.outputColorSpace=Pt,this.renderer.toneMapping=qd,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xd,this.container.appendChild(this.renderer.domElement),this.scene=new _u,this.scene.background=new Pe(14410991),this.scene.fog=new ol(14410991,130,320),this.pmrem=new Bc(this.renderer),this.envRT=this.pmrem.fromScene(new Nx,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.58,this.camera=new Wt(45,i/s,.12,600),this.controls=new zy(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.maxDistance=190,this.controls.minDistance=.8,this.controls.maxPolarAngle=Math.PI*.94,this.setupLighting(),this.applyPresetImmediate(Vc[0]),this.fpv=new sn(this.renderer.domElement,{onPointerLockChange:a=>this.callbacks.onPointerLockChange?.(a),onExitWalkRequest:()=>{if(this.measurements.isActive()){this.measurements.getDraftPointCount()>0?(this.measurements.clearDraft(),this.callbacks.onMeasurementStateChange?.()):this.setMeasurementMode(null);return}this.setNavigationMode("orbit")}}),this.measurements=new Vx(this.scene,this.container,{onStateChange:()=>this.callbacks.onMeasurementStateChange?.(),onHoverSnap:a=>this.callbacks.onMeasurementHoverSnap?.(a?a.snapKind:null)}),this.boundWalkShortcutKeyDown=a=>this.handleWalkShortcutKeys(a),window.addEventListener("keydown",this.boundWalkShortcutKeyDown),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container),this.startLoop()}setupLighting(){const e=new Uc(16774888,2.35);e.position.set(86,78,52),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=10,e.shadow.camera.far=240;const t=58;e.shadow.camera.left=-t,e.shadow.camera.right=t,e.shadow.camera.top=t,e.shadow.camera.bottom=-t,e.shadow.bias=-4e-4,e.shadow.normalBias=.025,e.target.position.copy(Bt([38,-21,0])),this.scene.add(e),this.scene.add(e.target);const n=new Om(14215418,12102294,.85);this.scene.add(n);const i=new Uc(15660026,.55);i.position.set(-40,32,-60),this.scene.add(i)}async loadModel(e="./models/courtyard_visitor.glb"){const t=new Qy;t.setMeshoptDecoder(kx);const n=await new Promise((c,l)=>{t.load(e,h=>c(h),h=>{if(h.total>0){const d=Math.min(99,Math.round(h.loaded/h.total*100));this.callbacks.onLoadProgress?.("glb",d)}},h=>l(h))});this.callbacks.onLoadProgress?.("parsing",99),this.modelRoot=n.scene,this.physicalNodes.clear(),this.overlayNodes.clear(),this.nodeToPubId.clear(),this.nodeToOverlay.clear(),this.dome05InnerMeshMap.clear();for(const c of this.repo.getAllElements())this.categoryVisibility.set(c.category,!0);this.modelRoot.traverse(c=>{const l=c.userData,h=typeof l?.pub_id=="string"?l.pub_id:null;if(h)this.physicalNodes.set(h,c),c.traverse(d=>{if(this.nodeToPubId.set(d,h),d.isMesh){const u=d;u.castShadow=!0,u.receiveShadow=!0,this.tunePbrMaterial(u),h==="Dome_05"&&!Array.isArray(u.material)&&u.material.name.toLowerCase().includes("kalemisi")&&this.dome05InnerMeshMap.set(u,u.material)}});else if(l?.is_toggleable_overlay===!0){const d=typeof l.overlay_name=="string"?l.overlay_name:c.name;this.overlayNodes.set(d,c),this.overlayVisibility.set(d,!0),c.traverse(u=>{if(this.nodeToOverlay.set(u,d),u.isMesh){const f=u;f.castShadow=!1,f.receiveShadow=!0,this.tuneOverlayMaterial(f)}})}}),this.scene.add(this.modelRoot);const i=this.repo.getColumnsHeritage();i&&this.columnResolver.registerColumns(this.physicalNodes,i);const s=this.repo.getDomesHeritage();s&&this.domeResolver.registerPilotDomes(this.physicalNodes,s);const a=this.repo.getArchesPendentivesHeritage();a&&this.archPendResolver.registerPilots(this.physicalNodes,a),this.applyDome05AzimuthalUvCorrection();const o=this.fpv.buildCollisionWorld(this.physicalNodes,this.repo);return this.callbacks.onBvhReady?.(o),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size),this.emitTelemetryNow(),{physicalCount:this.physicalNodes.size,overlayCount:this.overlayNodes.size}}tunePbrMaterial(e){const t=Array.isArray(e.material)?e.material:[e.material],n=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());for(const i of t)if(i.isMeshStandardMaterial){const s=i;s.envMapIntensity=.7,s.map&&(s.map.anisotropy=n),s.normalMap&&(s.normalMap.anisotropy=n)}}tuneOverlayMaterial(e){const t=Array.isArray(e.material)?e.material:[e.material],n=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());for(const i of t)if(i.isMeshStandardMaterial){const s=i;s.side=kt,s.polygonOffset=!0,s.polygonOffsetFactor=-1,s.polygonOffsetUnits=-1,(s.transparent||s.alphaTest>0)&&(s.alphaTest=Math.max(s.alphaTest,.35),s.transparent=!1,s.depthWrite=!0),s.map&&(s.map.anisotropy=n)}}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",t=>{this.pointerDownPos={x:t.clientX,y:t.clientY},this.tween=null,this.navigationMode==="walk"&&!this.fpv.isPointerLocked()&&(t.pointerType==="touch"||t.button===0)&&this.fpv.beginDragLook(t.clientX,t.clientY)}),window.addEventListener("pointerup",()=>{this.navigationMode==="walk"&&this.fpv.endDragLook()}),e.addEventListener("pointerup",t=>{const n=Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y);if(this.navigationMode==="walk"){if(this.fpv.endDragLook(),this.fpv.isPointerLocked())t.button===0&&(this.measurements.isActive()?this.placeMeasurementAtCrosshair():this.pickAtCenterCrosshair());else if(n<6)if(this.measurements.isActive()&&t.pointerType==="touch"){const i=this.raycastMeasurementAtPointer(t);if(i){const s=this.measurements.addPointFromHit(i);s&&this.callbacks.onToast?.(`Ölçüm kaydedildi: ${s.id} (${s.formattedSummary})`)}}else t.pointerType==="touch"?this.pickAtPointer(t):t.button===0&&this.fpv.requestPointerLock();return}if(n<8&&(t.pointerType==="touch"||t.button===0))if(this.measurements.isActive()){const i=this.raycastMeasurementAtPointer(t);if(i){const s=this.measurements.addPointFromHit(i);s&&this.callbacks.onToast?.(`Ölçüm kaydedildi: ${s.id} (${s.formattedSummary})`)}}else this.pickAtPointer(t)}),e.addEventListener("dblclick",()=>{if(this.measurements.isActive()){const t=this.measurements.finishActiveMeasurement();t&&this.callbacks.onToast?.(`Ölçüm tamamlandı: ${t.id} (${t.formattedSummary})`)}}),e.addEventListener("pointermove",t=>{if(this.navigationMode==="walk")return;const n=performance.now();if(!(n-this.lastHoverTime<45))if(this.lastHoverTime=n,this.measurements.isActive()){const i=this.raycastMeasurementAtPointer(t);this.measurements.updatePreview(i,this.camera,this.container.clientWidth,this.container.clientHeight),this.callbacks.onCursorMoveLocal?.(i?i.pointLocal:null)}else this.updateCursorCoords(t)}),e.addEventListener("pointerleave",()=>{this.navigationMode==="orbit"&&(this.callbacks.onCursorMoveLocal?.(null),this.measurements.hidePreview())})}handleWalkShortcutKeys(e){const t=e.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(this.measurements.isActive()){if(e.code==="Enter"){e.preventDefault();const n=this.measurements.finishActiveMeasurement();n&&this.callbacks.onToast?.(`Ölçüm tamamlandı: ${n.id} (${n.formattedSummary})`);return}if(e.ctrlKey&&e.code==="KeyZ"||e.code==="Backspace"){e.preventDefault(),this.measurements.undo();return}if(e.code==="Escape"&&this.navigationMode==="orbit"){e.preventDefault(),this.measurements.getDraftPointCount()>0?(this.measurements.clearDraft(),this.callbacks.onMeasurementStateChange?.()):this.setMeasurementMode(null);return}}this.navigationMode==="walk"&&(e.code==="KeyE"?(e.preventDefault(),this.measurements.isActive()?this.placeMeasurementAtCrosshair():this.pickAtCenterCrosshair()):e.code==="KeyR"&&(e.preventDefault(),this.resetWalkToStart()))}}raycastMeasurementAtPointer(e){if(!this.modelRoot)return null;this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.modelRoot,!0);return this.measurements.resolveHitFromIntersections(t,n=>this.isObjectEffectivelyVisible(n),this.nodeToPubId,this.nodeToOverlay)}raycastMeasurementAtCrosshair(){if(!this.modelRoot)return null;this.raycaster.setFromCamera(new se(0,0),this.camera);const e=this.raycaster.intersectObject(this.modelRoot,!0);return this.measurements.resolveHitFromIntersections(e,t=>this.isObjectEffectivelyVisible(t),this.nodeToPubId,this.nodeToOverlay)}placeMeasurementAtCrosshair(){const e=this.raycastMeasurementAtCrosshair();if(!e)return this.callbacks.onToast?.("Ölçüm için geçerli bir 3B yüzey bulunamadı."),null;const t=this.measurements.addPointFromHit(e);return t&&this.callbacks.onToast?.(`Ölçüm kaydedildi: ${t.id} (${t.formattedSummary})`),t}getMeasurementEngine(){return this.measurements}setMeasurementMode(e){this.measurements.setMode(e),this.renderer.domElement.style.cursor=e&&this.navigationMode==="orbit"?"crosshair":""}setVirtualWalkInput(e,t){this.fpv.setVirtualInput(e,t)}pickAtCenterCrosshair(){if(!this.modelRoot)return null;this.raycaster.setFromCamera(new se(0,0),this.camera);const e=this.raycaster.intersectObject(this.modelRoot,!0);for(const t of e)if(this.isObjectEffectivelyVisible(t.object))return this.resolveHitToSelection(t,!1);return null}resolveHitToSelection(e,t){const n=this.nodeToPubId.get(e.object);if(n){if(!t&&this.columnResolver.hasColumn(n)){const s=this.columnResolver.resolveHit(n,e);if(s)return this.selectSubcomponent(s.semantic_id,!1),this.selectedTarget}if(!t&&this.domeResolver.hasPilotDome(n)){const s=this.domeResolver.resolveHit(n,e);if(s)return this.selectDomeSubcomponent(s.semantic_id,!1),this.selectedTarget}if(!t&&this.archPendResolver.hasPilot(n)){const s=this.archPendResolver.resolveHit(n,e);if(s)return this.selectArchPendentiveSubcomponent(s.semantic_id,!1),this.selectedTarget}return this.selectById(n,!1),this.selectedTarget}const i=this.nodeToOverlay.get(e.object);return i?(this.selectOverlayByName(i,!1),this.selectedTarget):null}updateCrosshairHover(){if(!this.modelRoot)return;this.raycaster.setFromCamera(new se(0,0),this.camera);const e=this.raycaster.intersectObject(this.modelRoot,!0);let t=null;for(const n of e){if(!this.isObjectEffectivelyVisible(n.object))continue;const i=this.nodeToPubId.get(n.object);if(i){if(this.columnResolver.hasColumn(i)){const o=this.columnResolver.resolveHit(i,n);if(o){t=`${i.replace("_Detailed","")} › ${o.name_tr}`;break}}if(this.domeResolver.hasPilotDome(i)){const o=this.domeResolver.resolveHit(i,n);if(o){t=`${i} › ${o.name_tr}`;break}}if(this.archPendResolver.hasPilot(i)){const o=this.archPendResolver.resolveHit(i,n);if(o){t=`${i} › ${o.name_tr}`;break}}const a=this.repo.getById(i);t=a?a.name:i;break}const s=this.nodeToOverlay.get(n.object);if(s){t=`${s} (Süsleme)`;break}}t!==this.lastCrosshairLabel&&(this.lastCrosshairLabel=t,this.callbacks.onCrosshairHover?.(t))}setNavigationMode(e,t){if(!(this.navigationMode===e&&!t)){if(this.navigationMode=e,this.tween=null,e==="walk"){if(this.isolatedId&&this.exitIsolation(),this.controls.enabled=!1,this.fpv.setActive(!0,this.camera),t){const n=this.fpv.teleportToStopById(t,this.camera);!n.ok&&n.reason&&this.callbacks.onToast?.(n.reason)}else this.fpv.syncCamera(this.camera);this.callbacks.onCrosshairHover?.(null),this.lastCrosshairLabel=null}else{this.fpv.setActive(!1),this.fpv.setVirtualInput(0,0),this.controls.enabled=!0;const n=this.fpv.getLookTargetGlb();this.controls.target.copy(n),this.camera.fov=46,this.camera.updateProjectionMatrix(),this.controls.update(),this.callbacks.onCrosshairHover?.(null),this.lastCrosshairLabel=null}this.callbacks.onNavModeChange?.(e)}}getNavigationMode(){return this.navigationMode}teleportToTourStop(e){if(this.navigationMode!=="walk")return this.setNavigationMode("walk",e),{ok:!0};const t=this.fpv.teleportToStopById(e,this.camera);return!t.ok&&t.reason&&this.callbacks.onToast?.(t.reason),t}static PLAN_MIN_X=4.9;static PLAN_MAX_X=71.3;static PLAN_MIN_Y=-57.3;static PLAN_MAX_Y=16.5;ifcXyToPlanPct(e,t){const n=Math.max(Jt.PLAN_MAX_X-Jt.PLAN_MIN_X,Jt.PLAN_MAX_Y-Jt.PLAN_MIN_Y,1);return[(e-Jt.PLAN_MIN_X)/n*100,(t-Jt.PLAN_MIN_Y)/n*100]}planPctToIfcXy(e,t){const n=Math.max(Jt.PLAN_MAX_X-Jt.PLAN_MIN_X,Jt.PLAN_MAX_Y-Jt.PLAN_MIN_Y,1);return[Jt.PLAN_MIN_X+e/100*n,Jt.PLAN_MIN_Y+t/100*n]}safeTeleportToPlanPct(e,t){const[n,i]=this.planPctToIfcXy(e,t);return this.safeTeleportToIfcXY(n,i)}safeTeleportToIfcXY(e,t){const n=this.fpv.safeTeleportToIfcXY(e,t);return n.ok?(this.navigationMode!=="walk"?(this.navigationMode="walk",this.isolatedId&&this.exitIsolation(),this.controls.enabled=!1,this.fpv.setActive(!0,this.camera),this.callbacks.onNavModeChange?.("walk")):this.fpv.syncCamera(this.camera),this.callbacks.onToast?.("Seçilen avlu konumuna geçildi."),n):(this.callbacks.onToast?.(n.reason??"Seçilen noktaya geçilemedi."),n)}resetWalkToStart(){const e=this.fpv.resetToStart(this.camera);return e.ok&&this.callbacks.onToast?.("Başlangıç noktasına (Ana Giriş) dönüldü."),e}updatePointerNdc(e){const t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}getRaycastHit(e){if(!this.modelRoot)return null;this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.modelRoot,!0);for(const n of t)if(this.isObjectEffectivelyVisible(n.object))return n;return null}isObjectEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}updateCursorCoords(e){const t=this.getRaycastHit(e);if(!t){this.callbacks.onCursorMoveLocal?.(null);return}this.callbacks.onCursorMoveLocal?.(La(t.point))}pickAtPointer(e){const t=this.getRaycastHit(e);if(!t){this.clearSelection();return}this.resolveHitToSelection(t,e.shiftKey)}getNodePlanPos(e){const t=this.physicalNodes.get(e);if(!t)return null;const n=new $e().setFromObject(t);if(n.isEmpty())return null;const i=En(n.getCenter(new w));return this.ifcXyToPlanPct(i[0],i[1])}selectSubcomponent(e,t=!1){const n=this.columnResolver.getParentIdForSubcomponent(e),i=this.repo.getColumnSubcomponentById(e);if(!n||!i)return!1;const s=this.repo.getById(n);if(!s)return!1;this.clearHighlight();const a=this.columnResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"subcomponent",parentId:n,parentRecord:s,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&this.focusOnBox(a.box,2.4,9),!0):!1}selectDomeSubcomponent(e,t=!1){const n=this.domeResolver.getParentIdForSubcomponent(e),i=this.repo.getDomeSubcomponentById(e);if(!n||!i)return!1;const s=this.repo.getById(n);if(!s)return!1;this.clearHighlight();const a=this.domeResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"domeSubcomponent",parentId:n,parentRecord:s,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(i.mesh_slot_index===1?this.focusDomeCloseUp(n,"inner",!1):this.focusOnBox(a.box,4.5,16)),!0):!1}focusDomeCloseUp(e,t="outer",n=!0){const i=this.repo.getByName(e),s=this.physicalNodes.get(e);if(!i||!s)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),n&&this.selectById(i.pub_id,!1);const a=new $e().setFromObject(s),o=a.getCenter(new w),[c,l]=En(o),h=a.min.y,d=a.max.y,u=Math.max(d-h,2),f=new w(38.1,-20.5,0),g=new w().subVectors(f,new w(c,l,0));if(g.z=0,g.lengthSq()<.01&&g.set(0,-1,0),g.normalize(),t==="inner"){const y=new w(c+g.x*1.15,l+g.y*1.15,Math.max(h-5.2,2.2)),m=new w(c,l,h+u*.58);this.animateCamera(Bt([y.x,y.y,y.z]),Bt([m.x,m.y,m.z]),52,620)}else{const y=new w(c+g.x*9.2,l+g.y*9.2,d+4.2),m=new w(c,l,h+u*.52);this.animateCamera(Bt([y.x,y.y,y.z]),Bt([m.x,m.y,m.z]),42,620)}return!0}applyDome05AzimuthalUvCorrection(){if(this.dome05InnerMeshMap.size!==0)for(const e of this.dome05InnerMeshMap.keys()){const t=e.geometry,n=t.getAttribute("position"),i=t.getAttribute("uv");if(!n||!i)continue;let s=1/0,a=-1/0,o=1/0,c=-1/0,l=1/0,h=-1/0;for(let p=0;p<n.count;p++){const v=n.getX(p),_=n.getY(p),b=n.getZ(p);v<s&&(s=v),v>a&&(a=v),_<o&&(o=_),_>c&&(c=_),b<l&&(l=b),b>h&&(h=b)}const d=(s+a)*.5,u=(l+h)*.5,f=Math.max(c-o,1e-4);let g=1e-4;for(let p=0;p<n.count;p++){const v=Math.hypot(n.getX(p)-d,n.getZ(p)-u);v>g&&(g=v)}const y=.442,m=new Float32Array(n.count*2);for(let p=0;p<n.count;p++){const v=i.getX(p)-.5,_=i.getY(p)-.5,b=Math.hypot(v,_);if(b<1e-6){m[p*2]=.5,m[p*2+1]=.5;continue}const S=Math.min(Math.max(Math.hypot(n.getX(p)-d,n.getZ(p)-u)/g,0),1),E=Math.min(Math.max((n.getY(p)-o)/f,0),1),T=y*(Math.atan2(S,E)/(Math.PI*.5));m[p*2]=.5+v/b*T,m[p*2+1]=.5+_/b*T}t.setAttribute("uv",new bt(m,2)),t.attributes.uv.needsUpdate=!0}}selectArchPendentiveSubcomponent(e,t=!1){const n=this.archPendResolver.getParentIdForSubcomponent(e),i=this.repo.getArchPendentiveSubcomponentById(e);if(!n||!i)return!1;const s=this.repo.getById(n);if(!s)return!1;this.clearHighlight();const a=this.archPendResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"archPendentiveSubcomponent",parentId:n,parentRecord:s,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(s.category==="transitions"?this.focusArchPendentiveCloseUp(s.name,!1):this.focusOnBox(a.box,4.2,14)),!0):!1}focusArchPendentiveCloseUp(e,t=!0){const n=this.repo.getByName(e),i=this.physicalNodes.get(e);if(!n||!i)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),t&&this.selectById(n.pub_id,!1);const s=new $e().setFromObject(i),[a,o,c]=En(s.getCenter(new w)),l=new w(38.1,-20.5,0),h=new w().subVectors(l,new w(a,o,0));if(h.z=0,h.lengthSq()<.01&&h.set(0,-1,0),h.normalize(),n.category==="transitions"&&!n.name.startsWith("RoofStepWall_")){const d=new w(a+h.x*2.2,o+h.y*2.2,Math.max(s.min.y-4.4,2)),u=new w(a,o,(s.min.y+s.max.y)*.52);this.animateCamera(Bt([d.x,d.y,d.z]),Bt([u.x,u.y,u.z]),54,620)}else{const d=new w(a+h.x*9.8,o+h.y*9.8,Math.max(c-1.1,1.4)),u=new w(a,o,c);this.animateCamera(Bt([d.x,d.y,d.z]),Bt([u.x,u.y,u.z]),44,620)}return!0}selectParentOfSubcomponent(e=!1){this.selectedTarget?.kind==="subcomponent"||this.selectedTarget?.kind==="domeSubcomponent"||this.selectedTarget?.kind==="archPendentiveSubcomponent"?this.selectById(this.selectedTarget.parentId,e):this.selectedTarget?.kind==="physical"&&this.selectById(this.selectedTarget.pubId,e)}focusColumnCloseUp(e){const t=this.repo.getByName(e),n=this.physicalNodes.get(e);if(!t||!n)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),this.selectById(t.pub_id,!1);const i=new $e().setFromObject(n),[s,a,o]=En(i.getCenter(new w)),c=new w(s,a,o),l=new w(38.1,-20.5,1.5),h=new w().subVectors(l,c);h.z=0,h.lengthSq()<.01&&h.set(0,-1,0),h.normalize();const d=c.clone().addScaledVector(h,8.2);return d.z=Math.max(o-.3,.8),this.animateCamera(Bt([d.x,d.y,d.z]),Bt([c.x,c.y,c.z]),42,620),!0}selectById(e,t=!1){const n=this.repo.getById(e),i=this.physicalNodes.get(e);if(!n||!i)return;this.clearHighlight(),this.selectedTarget={kind:"physical",pubId:e,record:n};const s=n.category!=="arches"&&n.category!=="transitions"&&n.category!=="tierods"&&n.category!=="domes"&&n.category!=="columns";this.applyHighlight(i,13929e3,s),this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(n.category==="arches"||n.category==="transitions"?this.focusArchPendentiveCloseUp(n.name,!1):this.focusOnObject(i))}selectOverlayByName(e,t=!1){const n=this.repo.getOverlay(e),i=this.overlayNodes.get(e);!n||!i||(this.clearHighlight(),this.selectedTarget={kind:"overlay",name:e,record:n},this.applyHighlight(i,2845872),this.callbacks.onSelectionChange?.(this.selectedTarget),t&&this.focusOnObject(i))}clearSelection(){this.clearHighlight(),this.selectedTarget=null,this.callbacks.onSelectionChange?.(null)}getSelectedTarget(){return this.selectedTarget}applyHighlight(e,t,n=!0){const i=new Pe(t);if(e.traverse(s=>{if(s.isMesh){const a=s;this.highlightMeshBackup.set(a,a.material);const c=(Array.isArray(a.material)?a.material:[a.material]).map(l=>{const h=l.clone();if(h.isMeshStandardMaterial){const d=h;d.emissive=i.clone(),d.emissiveIntensity=n?.42:.5}return h});a.material=Array.isArray(a.material)?c:c[0]}}),n){const s=new $e().setFromObject(e);s.isEmpty()||(this.highlightOutline=new Va(s,new Pe(t)),this.scene.add(this.highlightOutline))}}clearHighlight(){for(const[e,t]of this.highlightMeshBackup.entries()){const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.dispose();e.material=t}this.highlightMeshBackup.clear(),this.highlightOutline&&(this.scene.remove(this.highlightOutline),this.highlightOutline.dispose(),this.highlightOutline=null),this.subHighlight&&(this.scene.remove(this.subHighlight.mesh),this.scene.remove(this.subHighlight.outline),this.subHighlight.dispose(),this.subHighlight=null)}focusSelected(){if(!this.selectedTarget)return;if(this.selectedTarget.kind==="subcomponent"){const t=this.columnResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,2.4,9);return}}if(this.selectedTarget.kind==="domeSubcomponent"){if(this.selectedTarget.subcomponent.mesh_slot_index===1){this.focusDomeCloseUp(this.selectedTarget.parentId,"inner",!1);return}const t=this.domeResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,4.5,16);return}}if(this.selectedTarget.kind==="archPendentiveSubcomponent"){if(this.selectedTarget.parentRecord.category==="transitions"){this.focusArchPendentiveCloseUp(this.selectedTarget.parentRecord.name,!1);return}const t=this.archPendResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,4.2,14);return}}const e=this.selectedTarget.kind==="physical"?this.physicalNodes.get(this.selectedTarget.pubId):this.selectedTarget.kind==="subcomponent"||this.selectedTarget.kind==="domeSubcomponent"||this.selectedTarget.kind==="archPendentiveSubcomponent"?this.physicalNodes.get(this.selectedTarget.parentId):this.overlayNodes.get(this.selectedTarget.name);e&&this.focusOnObject(e)}focusOnBox(e,t=3.8,n=65){if(e.isEmpty())return;const i=e.getCenter(new w),s=e.getSize(new w),a=Math.max(s.length()*.5,.55),o=new w().subVectors(this.camera.position,this.controls.target);o.lengthSq()<.01&&o.set(1,.35,1),o.normalize();const c=Math.min(Math.max(a*2.8,t),n),l=i.clone().addScaledVector(o,c);l.y<-1.4&&(l.y=-.6),this.animateCamera(l,i,44,580)}focusOnObject(e){const t=new $e().setFromObject(e);this.focusOnBox(t,3.8,65)}toggleIsolateSelected(){if(this.isolatedId)return this.exitIsolation(),!1;if(!this.selectedTarget||this.selectedTarget.kind==="overlay")return!1;const e=this.selectedTarget.kind==="physical"?this.selectedTarget.pubId:this.selectedTarget.parentId;this.isolatedId=e;for(const[n,i]of this.physicalNodes.entries())i.visible=n===e;for(const n of this.overlayNodes.values())n.visible=!1;const t=this.physicalNodes.get(e);return t&&this.focusOnObject(t),!0}exitIsolation(){this.isolatedId&&(this.isolatedId=null,this.syncVisibility())}isIsolated(){return this.isolatedId!==null}setCategoryVisibility(e,t){this.isolatedId=null,this.categoryVisibility.set(e,t),this.syncVisibility()}setAllCategoriesVisibility(e){this.isolatedId=null;for(const t of this.categoryVisibility.keys())this.categoryVisibility.set(t,e);this.syncVisibility()}setOverlayVisibility(e,t){this.isolatedId=null,this.overlayVisibility.set(e,t),this.syncVisibility(),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size)}setAllOverlaysVisibility(e){this.isolatedId=null;for(const t of this.overlayNodes.keys())this.overlayVisibility.set(t,e);this.syncVisibility(),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size)}getVisibleOverlayCount(){let e=0;for(const t of this.overlayVisibility.values())t&&(e+=1);return e}syncVisibility(){for(const[e,t]of this.physicalNodes.entries()){const n=this.repo.getById(e);t.visible=n?this.categoryVisibility.get(n.category)??!0:!0}for(const[e,t]of this.overlayNodes.entries())t.visible=this.overlayVisibility.get(e)??!0}applyPreset(e){const t=Vc.find(n=>n.id===e);t&&(this.navigationMode==="walk"&&this.setNavigationMode("orbit"),this.animateCamera(Bt(t.positionIfc),Bt(t.targetIfc),t.fov,700))}applyPresetImmediate(e){this.camera.fov=e.fov,this.camera.position.copy(Bt(e.positionIfc)),this.controls.target.copy(Bt(e.targetIfc)),this.camera.updateProjectionMatrix(),this.controls.update()}animateCamera(e,t,n,i){this.tween={startPos:this.camera.position.clone(),endPos:e,startTarget:this.controls.target.clone(),endTarget:t,startFov:this.camera.fov,endFov:n,startTime:performance.now(),durationMs:i}}handleResize(){const e=Math.max(this.container.clientWidth,100),t=Math.max(this.container.clientHeight,100);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}emitTelemetryNow(){const e=this.renderer.info,t=performance.memory,n=t?Math.round(t.usedJSHeapSize/(1024*1024)):null;this.callbacks.onTelemetry?.({fps:this.currentFps,drawCalls:e.render.calls,triangles:e.render.triangles,loadedPhysicalCount:this.physicalNodes.size,loadedOverlayCount:this.overlayNodes.size,visibleOverlayCount:this.getVisibleOverlayCount(),jsHeapMb:n})}startLoop(){this.prevFrameTime=performance.now();const e=t=>{this.animId=requestAnimationFrame(e);const n=Math.min(Math.max((t-this.prevFrameTime)/1e3,.001),.05);if(this.prevFrameTime=t,this.navigationMode==="walk"){this.fpv.update(n,this.camera);const i=En(this.camera.position),s=En(this.fpv.getLookTargetGlb()),[a,o]=this.ifcXyToPlanPct(i[0],i[1]),[c,l]=this.ifcXyToPlanPct(s[0],s[1]);if(this.callbacks.onCameraPlanUpdate?.(a,o,c,l),this.callbacks.onCameraLocalUpdate?.(La(this.camera.position)),t-this.lastCrosshairCheck>=130){if(this.lastCrosshairCheck=t,this.measurements.isActive()){const h=this.raycastMeasurementAtCrosshair();this.measurements.updatePreview(h,this.camera,this.container.clientWidth,this.container.clientHeight),this.callbacks.onCursorMoveLocal?.(h?h.pointLocal:null)}this.updateCrosshairHover(),this.callbacks.onWalkStatus?.(this.fpv.getTelemetry())}}else{if(this.tween){const h=Math.min(1,(t-this.tween.startTime)/this.tween.durationMs),d=h<.5?2*h*h:1-Math.pow(-2*h+2,2)/2;this.camera.position.lerpVectors(this.tween.startPos,this.tween.endPos,d),this.controls.target.lerpVectors(this.tween.startTarget,this.tween.endTarget,d),this.camera.fov=fi.lerp(this.tween.startFov,this.tween.endFov,d),this.camera.updateProjectionMatrix(),h>=1&&(this.tween=null)}this.controls.update();const i=En(this.camera.position),s=En(this.controls.target),[a,o]=this.ifcXyToPlanPct(i[0],i[1]),[c,l]=this.ifcXyToPlanPct(s[0],s[1]);this.callbacks.onCameraPlanUpdate?.(a,o,c,l),this.callbacks.onCameraLocalUpdate?.(La(this.camera.position))}this.renderer.render(this.scene,this.camera),this.measurements.updateLabels(this.camera,this.container.clientWidth,this.container.clientHeight),this.frameCount+=1,t-this.lastFpsSample>=600&&(this.currentFps=Math.round(this.frameCount*1e3/(t-this.lastFpsSample)),this.frameCount=0,this.lastFpsSample=t),t-this.lastTelemetryEmit>=750&&(this.lastTelemetryEmit=t,this.emitTelemetryNow())};this.animId=requestAnimationFrame(e)}dispose(){cancelAnimationFrame(this.animId),window.removeEventListener("keydown",this.boundWalkShortcutKeyDown),this.measurements.dispose(),this.fpv.dispose(),this.resizeObserver.disconnect(),this.clearHighlight(),this.envRT.dispose(),this.pmrem.dispose(),this.controls.dispose(),this.renderer.dispose()}}const Hd=["columns","domes","transitions","arches","spandrels","walls","windows","doors","portals","floors","roofs","fountain","finials","tierods","other"];class Z0{container;repo;cb;activeTab="layers";searchQuery="";classFilter="";selectedPubId=null;selectedOverlay=null;currentNavMode="orbit";activeTourStopId="main_entrance";visibleOverlaysCount=59;totalOverlaysCount=59;categoryStates=new Map;overlayStates=new Map;constructor(e,t,n){this.container=e,this.repo=t,this.cb=n}initialize(){for(const e of Hd)this.categoryStates.set(e,!0);for(const e of this.repo.getAllOverlays())this.overlayStates.set(e.name,!0);this.totalOverlaysCount=this.repo.getAllOverlays().length,this.visibleOverlaysCount=this.totalOverlaysCount,this.render()}setNavMode(e,t){this.currentNavMode=e,t!==void 0&&(this.activeTourStopId=t),this.render()}setOverlaySummary(e,t){this.visibleOverlaysCount=e,this.totalOverlaysCount=t;const n=this.container.querySelector("[data-overlay-count-badge]");n&&(n.textContent=`${e}/${t}`)}setSelection(e,t){this.selectedPubId=e,this.selectedOverlay=t,(this.activeTab==="tree"||this.activeTab==="overlays")&&this.renderBody()}render(){this.container.innerHTML=`
      <div class="panel-tabs panel-tabs-3">
        <button class="panel-tab ${this.activeTab==="layers"?"active":""}" data-tab="layers">${J("tabLayers")}</button>
        <button class="panel-tab ${this.activeTab==="tree"?"active":""}" data-tab="tree">${J("tabTree")}</button>
        <button class="panel-tab ${this.activeTab==="overlays"?"active":""}" data-tab="overlays">${J("tabOverlays")}</button>
        <button class="panel-tab mobile-close-tab" data-close-left title="Kapat">×</button>
      </div>
      <div class="panel-body" data-left-body></div>
    `,this.container.querySelectorAll("[data-tab]").forEach(e=>{e.addEventListener("click",()=>{this.activeTab=e.dataset.tab,this.render()})}),this.container.querySelector("[data-close-left]")?.addEventListener("click",()=>{this.cb.onCloseMobile?.()}),this.renderBody()}renderBody(){const e=this.container.querySelector("[data-left-body]");e&&(this.activeTab==="layers"?this.renderLayersTab(e):this.activeTab==="tree"?this.renderTreeTab(e):this.renderOverlaysTab(e))}renderLayersTab(e){const t=this.repo.getCategoryMap(),i=[{key:"overview",label:J("camGroupOverview")},{key:"facades",label:J("camGroupFacades")},{key:"eyelevel",label:J("camGroupEyelevel")},{key:"details",label:J("camGroupDetails")}].map(o=>{const c=Vc.filter(l=>l.group===o.key);return`
          <div class="cam-group">
            <div class="cam-group-label">${o.label}</div>
            <div class="cam-grid">
              ${c.map(l=>`<button class="cam-btn" data-cam-preset="${l.id}">${J(l.labelKey)}</button>`).join("")}
            </div>
          </div>
        `}).join(""),s=Hd.filter(o=>(t.get(o)?.length??0)>0).map(o=>{const c=t.get(o)?.length??0,l=this.categoryStates.get(o)??!0;return`
          <div class="cat-row">
            <label class="cat-label">
              <input type="checkbox" data-cat-check="${o}" ${l?"checked":""} />
              <span>${cr(o)}</span>
            </label>
            <span class="count-pill">${c}</span>
          </div>
        `}).join(""),a=Pl.map(o=>`
      <button class="tour-stop-btn ${this.currentNavMode==="walk"&&this.activeTourStopId===o.id?"active":""}" data-tour-stop="${o.id}">
        <span class="tour-stop-title">
          <span>${this.escapeHtml(o.label)}</span>
          <span class="count-pill">${o.floorElement.replace("Ground_","")}</span>
        </span>
        <span class="tour-stop-sub">${this.escapeHtml(o.subtitle)}</span>
      </button>
    `).join("");e.innerHTML=`
      <div class="sec-block" style="border-left:3px solid var(--accent-heritage);">
        <div class="sec-header">
          <h3 class="sec-title">Gezinme Modu ve Sanal Gezi</h3>
          <button class="btn-xs" data-walk-reset title="Ana Giriş noktasına dön">${J("walkReturnStart")}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <button class="btn-xs ${this.currentNavMode==="orbit"?"primary":""}" data-set-nav="orbit" style="justify-content:center;padding:6px 8px;">${J("navModeOrbit")}</button>
          <button class="btn-xs ${this.currentNavMode==="walk"?"heritage":""}" data-set-nav="walk" style="justify-content:center;padding:6px 8px;">${J("navModeWalk")}</button>
        </div>
        <div class="sec-header" style="margin-bottom:4px;">
          <span style="font-size:10.5px;font-weight:700;color:var(--text-secondary);">${J("walkTourStopsTitle")}</span>
        </div>
        <div style="font-size:10.5px;color:var(--text-muted);margin-bottom:6px;">${J("walkTourStopsHint")}</div>
        ${a}
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${J("sectionCameraPresets")}</h3>
        </div>
        ${i}
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${J("sectionOverlayMaster")}</h3>
          <span class="count-pill" data-overlay-count-badge>${this.visibleOverlaysCount}/${this.totalOverlaysCount}</span>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px;">${J("overlaysMasterHint")}</div>
        <div class="mini-actions">
          <button class="btn-xs heritage" data-ov-all="on">${J("overlaysAllOn")}</button>
          <button class="btn-xs" data-ov-all="off">${J("overlaysAllOff")}</button>
        </div>
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${J("sectionArchitecturalCategories")}</h3>
          <div class="mini-actions">
            <button class="btn-xs" data-cat-all="on">${J("showAllCategories")}</button>
            <button class="btn-xs" data-cat-all="off">${J("hideAllCategories")}</button>
          </div>
        </div>
        ${s}
      </div>
    `,e.querySelectorAll("[data-set-nav]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.setNav;this.currentNavMode=c,this.cb.onNavModeChange(c),this.renderBody()})}),e.querySelectorAll("[data-tour-stop]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.tourStop;this.currentNavMode="walk",this.activeTourStopId=c,this.cb.onTourStopSelect(c),this.renderBody(),this.cb.onCloseMobile?.()})}),e.querySelector("[data-walk-reset]")?.addEventListener("click",()=>{this.activeTourStopId="main_entrance",this.cb.onWalkResetStart(),this.renderBody()}),e.querySelectorAll("[data-ov-all]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.ovAll==="on";for(const l of this.overlayStates.keys())this.overlayStates.set(l,c);this.visibleOverlaysCount=c?this.totalOverlaysCount:0,this.cb.onAllOverlaysToggle(c),this.render()})}),e.querySelectorAll("[data-cam-preset]").forEach(o=>{o.addEventListener("click",()=>{o.dataset.camPreset&&(this.cb.onCameraPreset(o.dataset.camPreset),this.cb.onCloseMobile?.())})}),e.querySelectorAll("[data-cat-check]").forEach(o=>{o.addEventListener("change",()=>{const c=o.dataset.catCheck;this.categoryStates.set(c,o.checked),this.cb.onCategoryToggle(c,o.checked)})}),e.querySelectorAll("[data-cat-all]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.catAll==="on";for(const l of this.categoryStates.keys())this.categoryStates.set(l,c);this.cb.onAllCategoriesToggle(c),this.renderBody()})})}renderTreeTab(e){const t=this.repo.getUniqueClasses(),n=this.repo.searchElements(this.searchQuery,this.classFilter),i=n.length===0?`<div style="padding:18px;text-align:center;color:var(--text-muted);">${J("searchNoResults")}</div>`:n.slice(0,220).map(c=>`
                <div class="tree-item ${c.pub_id===this.selectedPubId?"selected":""}" data-pub-id="${c.pub_id}">
                  <div>
                    <div class="tree-item-name">${this.escapeHtml(c.name)}</div>
                    <div class="tree-item-meta">${cr(c.category)} • ${this.escapeHtml(c.wing)}</div>
                  </div>
                  <span class="count-pill">${c.ifc_class.replace("Ifc","")}</span>
                </div>
              `).join("");e.innerHTML=`
      <div class="search-box">
        <input class="search-input" type="search" data-search-input value="${this.escapeHtml(this.searchQuery)}" placeholder="Eleman adı, kanat veya malzeme ara..." />
        <select class="filter-select" data-class-select>
          <option value="">${J("filterAllClasses")}</option>
          ${t.map(c=>`<option value="${c}" ${c===this.classFilter?"selected":""}>${c}</option>`).join("")}
        </select>
        <div class="search-count">${n.length} / ${this.repo.getAllElements().length} ${J("searchResultsCount")}</div>
      </div>
      <div data-tree-list>${i}</div>
    `;const s=e.querySelector("[data-search-input]");s?.addEventListener("input",()=>{this.searchQuery=s.value;const c=e.querySelector("[data-tree-list]");if(c){const l=this.repo.searchElements(this.searchQuery,this.classFilter),h=e.querySelector(".search-count");h&&(h.textContent=`${l.length} / ${this.repo.getAllElements().length} ${J("searchResultsCount")}`),c.innerHTML=l.length===0?`<div style="padding:18px;text-align:center;color:var(--text-muted);">${J("searchNoResults")}</div>`:l.slice(0,220).map(d=>`
              <div class="tree-item ${d.pub_id===this.selectedPubId?"selected":""}" data-pub-id="${d.pub_id}">
                <div>
                  <div class="tree-item-name">${this.escapeHtml(d.name)}</div>
                  <div class="tree-item-meta">${cr(d.category)} • ${this.escapeHtml(d.wing)}</div>
                </div>
                <span class="count-pill">${d.ifc_class.replace("Ifc","")}</span>
              </div>
            `).join(""),this.bindTreeItems(c)}});const a=e.querySelector("[data-class-select]");a?.addEventListener("change",()=>{this.classFilter=a.value,this.renderBody()});const o=e.querySelector("[data-tree-list]");o&&this.bindTreeItems(o)}bindTreeItems(e){e.querySelectorAll("[data-pub-id]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.pubId;n&&(this.cb.onSelectPhysical(n,!0),this.cb.onCloseMobile?.())})})}renderOverlaysTab(e){const t=this.repo.getAllOverlays(),n=new Map;for(const s of t){const a=s.material_key||"other",o=n.get(a)??[];o.push(s),n.set(a,o)}const i=Array.from(n.entries()).map(([s,a])=>{const o=a.map(c=>{const l=this.overlayStates.get(c.name)??!0;return`
              <div class="overlay-row ${c.name===this.selectedOverlay?"selected":""}">
                <input type="checkbox" data-ov-check="${this.escapeHtml(c.name)}" ${l?"checked":""} />
                <button class="overlay-name-btn" data-ov-focus="${this.escapeHtml(c.name)}">${this.escapeHtml(c.name)}</button>
                <span class="count-pill">CC BY-SA</span>
              </div>
            `}).join("");return`
          <div class="sec-block">
            <div class="sec-header">
              <h3 class="sec-title">${this.escapeHtml(s)}</h3>
              <span class="count-pill">${a.length}</span>
            </div>
            ${o}
          </div>
        `}).join("");e.innerHTML=`
      <div class="sec-block">
        <div style="font-size:11px;color:var(--text-secondary);margin-bottom:8px;">
          Tarihî belgeleme ve CC BY-SA fotoğraf referanslarıyla eklenen <strong>${t.length}</strong> dekoratif katman (kitabeler, çiniler, şebekeler, kalem işi ve kubbe şemseleri).
        </div>
        <div class="mini-actions">
          <button class="btn-xs heritage" data-ov-all2="on">${J("overlaysAllOn")}</button>
          <button class="btn-xs" data-ov-all2="off">${J("overlaysAllOff")}</button>
        </div>
      </div>
      ${i}
    `,e.querySelectorAll("[data-ov-all2]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.ovAll2==="on";for(const o of this.overlayStates.keys())this.overlayStates.set(o,a);this.visibleOverlaysCount=a?this.totalOverlaysCount:0,this.cb.onAllOverlaysToggle(a),this.render()})}),e.querySelectorAll("[data-ov-check]").forEach(s=>{s.addEventListener("change",()=>{const a=s.dataset.ovCheck;this.overlayStates.set(a,s.checked),this.cb.onOverlayToggle(a,s.checked)})}),e.querySelectorAll("[data-ov-focus]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.ovFocus;this.cb.onSelectOverlay(a,!0),this.cb.onCloseMobile?.()})})}escapeHtml(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}const J0=[{id:"general",label:"Genel Bilgiler"},{id:"geometry",label:"Mimari ve Geometrik Özellikler"},{id:"material",label:"Malzeme & Teknik"},{id:"heritage",label:"Tarihçe & İşlev"},{id:"sources",label:"Kaynaklar & Kanıt"}],Gd={A:"Düzey A — Doğrudan ilgili elemana ait akademik veya arşivsel belge",B:"Düzey B — Akademik kaynak ve mekânsal/fotoğrafik eşleştirmeyle güçlü destek",C:"Düzey C — Eleman grubuna ilişkin belgelenmiş genel bilgi",D:"Düzey D — Görsel benzerliğe veya mimari yoruma dayalı çıkarım",E:"Düzey E — Tarihî rivayet veya doğrulanmamış bilgi"};class Q0{container;repo;cb;target=null;lastSelectionKey="";isolated=!1;activeTab="general";constructor(e,t,n){this.container=e,this.repo=t,this.cb=n}setSelection(e,t){const n=e?e.kind==="physical"?`phys:${e.pubId}`:e.kind==="overlay"?`ov:${e.name}`:`${e.kind}:${e.parentId}:${e.subcomponent.semantic_id}`:"empty",i=n!==this.lastSelectionKey;if(this.lastSelectionKey=n,this.target=e,this.isolated=t,this.render(),i){const s=this.container.querySelector(".panel-body");s&&(s.scrollTop=0)}}setIsolated(e){this.isolated=e,this.render()}setActiveTab(e){this.activeTab=e,this.render()}getActiveTab(){return this.activeTab}render(){const e=this.target?this.target.kind==="subcomponent"||this.target.kind==="domeSubcomponent"||this.target.kind==="archPendentiveSubcomponent"?`${this.target.parentRecord.name.replace("_Detailed","")} Parça`:this.target.kind==="physical"?this.target.record.ifc_class.replace("Ifc",""):"Süsleme":"332 + 59",t=`
      <div class="inspector-head">
        <h2>${J("inspectorTitle")}</h2>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="count-pill">${e}</span>
          <button class="btn-xs mobile-close-btn" data-close-right title="Kapat">×</button>
        </div>
      </div>
    `;if(!this.target){this.renderEmpty(t);return}if(this.target.kind==="subcomponent")this.renderColumnSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="domeSubcomponent")this.renderDomeSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="archPendentiveSubcomponent")this.renderArchPendentiveSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="physical"){const n=this.target.record.pub_id,i=this.repo.getPilotArchPendentiveById(n),s=this.repo.getTieRodHeritageById(n),a=this.repo.getPilotDomeById(n),o=this.repo.getDomeLinkedPhysicalById(n),c=this.repo.getDomeInventoryById(n);i?this.renderPilotArchPendentiveParent(t,this.target.record,i):s?this.renderTieRodHeritage(t,this.target.record,s):a?this.renderPilotDomeParent(t,this.target.record,a):o?this.renderLinkedDomePhysical(t,this.target.record,o):c?this.renderNonPilotDomeInventory(t,this.target.record,c):this.renderPhysical(t,this.target.record)}else this.renderOverlay(t,this.target.record)}renderEmpty(e){const t=this.repo.getColumnsHeritage(),n=this.repo.getDomesHeritage(),i=this.repo.getArchesPendentivesHeritage();this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="inspector-empty">
          <div style="font-size:28px;color:var(--accent-heritage);">◈</div>
          <h3>${J("inspectorEmptyTitle")}</h3>
          <p style="font-size:12px;margin:0;">${J("inspectorEmptyBody")}</p>
        </div>

        ${i?`
          <div class="pilot-callout" style="border-color:rgba(180,83,9,0.42);background:linear-gradient(180deg, rgba(254,243,199,0.28), rgba(255,255,255,0.65));">
            <div class="pilot-callout-head">
              <strong>Kemerler, Pandantifler & Metal Gergiler</strong>
              <span class="ev-pill ev-A">52 Kemer • 28 Pandantif • 37 Gergi</span>
            </div>
            <p style="font-size:11.5px;margin:4px 0 8px;color:var(--text-secondary);">
              Avludaki revak ve enine kemerler, kubbe geçiş pandantifleri ve metal gergiler üzerinde alt bölge seçimi ve tarihî sorgulama yapabilirsiniz.
            </p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
              <button class="btn-xs primary" data-jump-ap="Arcade_03_Arch_06" style="justify-content:center;">Son Cemaat Kemeri</button>
              <button class="btn-xs" data-jump-ap="Arcade_02_Arch_04" style="justify-content:center;">Yan Revak Kemeri</button>
              <button class="btn-xs" data-jump-ap="Transition_05_Batch_Refined" style="justify-content:center;">Merkez Pandantif</button>
              <button class="btn-xs" data-jump-ap="Portico_TieRod_21" style="justify-content:center;">Metal Gergi</button>
              <button class="btn-xs heritage" data-open-ap-inv="true" style="grid-column:1 / -1;justify-content:center;">Kemer, Pandantif & Gergi Envanteri</button>
            </div>
          </div>`:""}

        ${n?`
          <div class="pilot-callout dome-pilot-callout">
            <div class="pilot-callout-head">
              <strong>28 Avlu Kubbesi Mimari Sistemi</strong>
              <span class="ev-pill ev-A">28 Kubbe</span>
            </div>
            <p style="font-size:11.5px;margin:4px 0 8px;color:var(--text-secondary);">
              Avludaki <strong>28 kubbenin</strong> dış kurşun örtüsü, iç yüzeyi, oturma kuşağı, geçiş pandantifi ve alemi ayrı ayrı incelenebilir.
            </p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
              <button class="btn-xs primary" data-jump-dome="Dome_05" data-dome-view="outer" style="justify-content:center;">Merkez Kubbe (D05)</button>
              <button class="btn-xs" data-jump-dome="Dome_05" data-dome-view="inner" style="justify-content:center;">D05 Kalem İşi İç</button>
              <button class="btn-xs" data-jump-dome="Dome_16" data-dome-view="outer" style="justify-content:center;">Yan Revak Kubbesi</button>
              <button class="btn-xs" data-jump-dome="Dome_01" data-dome-view="outer" style="justify-content:center;">Köşe Kubbesi (D01)</button>
              <button class="btn-xs heritage" data-open-dome-inv="true" style="grid-column:1 / -1;justify-content:center;">28 Kubbe Planı ve "Neden 28?"</button>
            </div>
          </div>`:""}

        ${t?`
          <div class="pilot-callout">
            <div class="pilot-callout-head">
              <strong>24 Avlu Sütunu ve Alt Bileşenleri</strong>
              <span class="ev-pill ev-B">${t.column_count} Sütun • ${t.subcomponent_count} Parça</span>
            </div>
            <p style="font-size:11.5px;margin:4px 0 8px;color:var(--text-secondary);">
              Avludaki sütunların <em>Kaide, Alt Bilezik, Gövde, Üst Bilezik, Mukarnas Başlık ve Abaküs</em> bölümlerine 3B sahneden doğrudan tıklayabilirsiniz.
            </p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
              <button class="btn-xs primary" data-jump-col="C08_Detailed" style="justify-content:center;">C08 (Mısır Graniti)</button>
              <button class="btn-xs" data-jump-col="C05_Detailed" style="justify-content:center;">C05 (Ana Giriş)</button>
              <button class="btn-xs" data-jump-col="C02_Detailed" style="justify-content:center;">C02 (Beyaz Mermer)</button>
              <button class="btn-xs" data-jump-col="C18_Detailed" style="justify-content:center;">C18 (Kırmızı Porfir)</button>
            </div>
          </div>`:""}

        <div class="uncertainty-box" style="margin-top:8px;">
          <strong>Bilgilendirme:</strong> Bu platform tarihî görselleştirme, mimari sorgulama ve bilgilendirme amaçlıdır; sunulan ölçüler 3B HBIM modelinden alınan yaklaşık değerler olup hassas mühendislik ölçümü yerine geçmez.
        </div>
      </div>
    `,this.bindEmptyActions()}bindEmptyActions(){this.container.querySelector("[data-close-right]")?.addEventListener("click",()=>this.cb.onCloseMobile?.()),this.container.querySelectorAll("[data-jump-col]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.jumpCol&&(this.cb.onJumpToColumn(e.dataset.jumpCol),this.cb.onCloseMobile?.())})}),this.container.querySelectorAll("[data-jump-dome]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.jumpDome,n=e.dataset.domeView||"outer";t&&(this.cb.onFocusDomeView(t,n),this.cb.onCloseMobile?.())})}),this.container.querySelector("[data-open-dome-inv]")?.addEventListener("click",()=>{this.cb.onOpenDomeInventory(),this.cb.onCloseMobile?.()}),this.container.querySelectorAll("[data-jump-ap]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.jumpAp&&(this.cb.onFocusArchPendentiveCloseUp(e.dataset.jumpAp,!0),this.cb.onCloseMobile?.())})}),this.container.querySelector("[data-open-ap-inv]")?.addEventListener("click",()=>{this.cb.onOpenArchPendentiveInventory(),this.cb.onCloseMobile?.()})}renderTabBar(){return`
      <div class="insp-tabs" role="tablist" aria-label="Bilgi Sekmeleri">
        ${J0.map(e=>`
          <button class="insp-tab ${this.activeTab===e.id?"active":""}"
            role="tab" aria-selected="${this.activeTab===e.id?"true":"false"}"
            data-insp-tab="${e.id}">${this.esc(e.label)}</button>`).join("")}
      </div>
    `}shortColLabel(e){return e.endsWith("_BASE")?"Kaide":e.endsWith("_LOWER_COLLAR")?"Alt Bilezik":e.endsWith("_SHAFT")?"Gövde":e.endsWith("_UPPER_COLLAR")?"Üst Bilezik":e.endsWith("_CAPITAL")?"Başlık":e.endsWith("_ABACUS")?"Abaküs":e}renderColumnSubcomponentStrip(e,t){return`
      <div class="c08-sub-strip">
        <div class="c08-sub-strip-head">
          <span>${this.esc(e.column_code)} Alt Bileşenleri</span>
          <span class="mono" style="font-size:9.5px;color:var(--text-muted);">6 parça</span>
        </div>
        <div class="c08-sub-pills">
          <button class="c08-pill ${t===null?"active parent":""}" data-col-parent="true">
            Ana Sütun (${this.esc(e.column_code)})
          </button>
          ${e.subcomponents.map(n=>`
            <button class="c08-pill ${t===n.semantic_id?"active":""}"
              data-col-sub="${this.esc(n.semantic_id)}"
              style="--pill-accent:${this.esc(n.highlight_color_hex)};">
              <span class="c08-dot" style="background:${this.esc(n.highlight_color_hex)};"></span>
              ${this.esc(this.shortColLabel(n.semantic_id))}
            </button>`).join("")}
        </div>
      </div>
    `}renderColumnSubcomponent(e,t,n){const i=this.repo.getColumnHeritageById(t.pub_id),s=i?.parent_heritage??null;let a="";if(this.activeTab==="general")a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Bileşen Kimliği ve İşlevi</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Karşılığı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Bağlı Sütun</th><td>${this.esc(n.parent_pub_id)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(s?.true_geo_direction??t.wing)}</td></tr>
            <tr><th>Avlu Bölgesi</th><td>${this.esc(s?.architectural_zone??t.wing)}</td></tr>
            <tr><th>Mimari İşlevi</th><td>${this.esc(n.architectural_function)}</td></tr>
            <tr><th>Kanıt Düzeyi</th><td><span class="ev-pill ev-${n.evidence_level}">Düzey ${n.evidence_level}</span></td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const o=n.geometry_approx,c=i?.geometry_summary?.geometric_evidence_note;a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Bölüm</th><td>${this.esc(n.name_tr)}</td></tr>
            <tr><th>Avlu Bölgesi</th><td>${this.esc(s?.architectural_zone??t.wing)}</td></tr>
            <tr><th>Yaklaşık Bileşen Yüksekliği</th><td class="mono">${this.fmtM(o?.height_m)}</td></tr>
            <tr><th>Yaklaşık Çap (Min / Medyan / Maks)</th><td class="mono">${o?.diameter_min_m!=null&&o?.diameter_max_m!=null?`~${o.diameter_min_m.toFixed(3)} / ~${(o.diameter_median_m??o.diameter_min_m).toFixed(3)} / ~${o.diameter_max_m.toFixed(3)} m`:"Belgelenmemiş"}</td></tr>
            <tr><th>Yaklaşık Yüzey Alanı</th><td class="mono">${o?.surface_area_m2!=null?`~${o.surface_area_m2.toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            <tr><th>Bileşen Türü</th><td>${n.is_metal_component?"Metal Bilezik / Kenet Elemanı":"Taş Taşıyıcı Bileşen"}</td></tr>
            <tr><th>Mimari Ayrım</th><td>Kesit profili değişimi ve mimari birleşim sınırı</td></tr>
          </table>
          ${c?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(c)}</div>`:""}
          ${this.renderScaleCaveat(!1)}
        </div>`}else this.activeTab==="material"?a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme</th><td><strong>${this.esc(n.material_name_tr)}</strong></td></tr>
            <tr><th>Arşivsel Kayıt</th><td>${this.esc(n.archival_material_record)}</td></tr>
            <tr><th>Jeolojik Tür</th><td>${this.esc(n.geological_type)}</td></tr>
            <tr><th>Ocak / Köken Referansı</th><td>${this.esc(n.geological_quarry_origin)}</td></tr>
            <tr><th>Devşirme Durumu</th><td>${this.esc(n.spolia_status)} (${this.esc(n.spolia_procurement_region)})</td></tr>
            <tr><th>Yapım Tekniği</th><td>${this.esc(n.historical_construction_technique)}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bağlam</h3></div>
          <table class="kv-table">
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
            ${s?`<tr><th>Sütunun Tarihî Önemi</th><td>${this.esc(s.historical_architectural_significance)}</td></tr>`:""}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11px;font-weight:600;margin:5px 0;">${this.esc(Gd[n.evidence_level])}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${this.esc(n.highlight_color_hex)};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">Sütun Alt Bileşeni</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div style="font-size:11px;color:var(--text-secondary);">Bağlı Sütun: <strong>${this.esc(t.name)}</strong></div>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-col-parent="true">Ana Sütuna Dön</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderColumnSubcomponentStrip(i,n.semantic_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${a}</div>
      </div>
    `,this.bindActions()}renderPilotDomeStrip(e,t){return`
      <div class="c08-sub-strip dome-sub-strip">
        <div class="c08-sub-strip-head">
          <span>${this.esc(e.dome_id)} Alt Bileşenleri</span>
        </div>
        <div class="c08-sub-pills">
          <button class="c08-pill ${t===null?"active parent":""}" data-phys-id="${this.esc(e.pub_id)}">Ana Kubbe</button>
          ${e.subcomponents.map(n=>`
            <button class="c08-pill ${t===n.semantic_id?"active":""}"
              data-dome-sub="${this.esc(n.semantic_id)}"
              style="--pill-accent:${this.esc(n.highlight_color_hex)};">
              <span class="c08-dot" style="background:${this.esc(n.highlight_color_hex)};"></span>
              ${this.esc(n.name_tr)}
            </button>`).join("")}
          ${e.linked_transition_names.map(n=>`<button class="c08-pill ifc-link-pill" data-phys-id="${this.esc(n)}">Geçiş: ${this.esc(n.replace("_Batch_Refined",""))}</button>`).join("")}
          ${e.linked_finial_name?`<button class="c08-pill ifc-link-pill" data-phys-id="${this.esc(e.linked_finial_name)}">Alem</button>`:""}
        </div>
        <div class="dome-cam-strip">
          <button class="btn-xs" data-dome-cam="${this.esc(e.dome_id)}" data-dome-view="outer">Dış Görünüm</button>
          <button class="btn-xs primary" data-dome-cam="${this.esc(e.dome_id)}" data-dome-view="inner">İç Kubbe Görünümü</button>
          <button class="btn-xs heritage" data-open-dome-inv="true">28 Kubbe Planı</button>
        </div>
      </div>
    `}renderPilotDomeParent(e,t,n){let i="";if(this.activeTab==="general")i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kubbe Mimari Kimliği</h3></div>
          <table class="kv-table">
            <tr><th>Kubbe Adı</th><td><strong>${this.esc(n.title_tr)}</strong></td></tr>
            <tr><th>Mimari Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function_tr)}</td></tr>
            <tr><th>Taşıyıcı Yük Yolu</th><td>${this.esc(n.structural_load_path_tr)}</td></tr>
            <tr><th>Bağlı Sütunlar</th><td class="mono">${this.esc(n.linked_columns.join(", ")||"—")}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const s=n.geometry_summary;i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Geometrik Profil</th><td>${this.esc(s?.profile_shape_tr||"Belgelenmemiş")}</td></tr>
            <tr><th>Yaklaşık Dış Çap / Yarıçap</th><td class="mono">${s?.base_diameter_outer_m!=null?`~${s.base_diameter_outer_m.toFixed(3)} m / ~${(s.base_radius_outer_m??s.base_diameter_outer_m*.5).toFixed(3)} m`:"Belgelenmemiş"}</td></tr>
            <tr><th>Yaklaşık İç Çap</th><td class="mono">${this.fmtM(s?.base_diameter_inner_m)}</td></tr>
            <tr><th>Yaklaşık Kubbe Yükselimi</th><td class="mono">${this.fmtM(s?.outer_rise_m)}${s?.rise_to_outer_radius_ratio!=null?` (Yükselim/R ≈ ${s.rise_to_outer_radius_ratio.toFixed(3)})`:""}</td></tr>
            <tr><th>Dış / İç Yüzey Alanı (Yaklaşık)</th><td class="mono">${s?.outer_surface_area_m2!=null?`Dış: ~${s.outer_surface_area_m2.toFixed(2)} m² • İç: ~${(s.inner_surface_area_m2??0).toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            <tr><th>Model Kabuk Kalınlığı</th><td class="mono">${s?.modeled_shell_thickness_m!=null?`~${(s.modeled_shell_thickness_m*100).toFixed(1)} cm ${s.shell_thickness_verified?"":"(doğrulanmamış model varsayımı)"}`:"Belgelenmemiş"}</td></tr>
            ${s?.springing_height_ref_orbeyi?`<tr><th>Literatür Üzengi Referansı</th><td>${this.esc(s.springing_height_ref_orbeyi)}</td></tr>`:""}
            <tr><th>İlişkili Kemerler</th><td class="mono">${this.esc(n.linked_arches.join(", ")||"—")}</td></tr>
          </table>
          ${s?.geometry_caveat?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(s.geometry_caveat)}</div>`:""}
          ${this.renderScaleCaveat(s?!s.shell_thickness_verified:!0)}
        </div>`}else this.activeTab==="material"?i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            ${Object.entries(n.material_and_construction).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}
            <tr><th>Kalem İşi Süsleme</th><td>${this.esc(n.kalemisi_detail_tr||(n.has_kalemisi_layer?"Mevcut (Fotoğraf referanslı)":"Genel sıva yüzeyi"))}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Özellikler</h3></div>
          <table class="kv-table">
            ${Object.entries(n.historical_and_architectural).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Bilimsel Notlar & Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11px;font-weight:600;margin:5px 0;">${this.esc(Gd[n.evidence_level])}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:#b45309;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">Revak Kubbesi</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div style="font-size:11px;color:var(--text-secondary);">${this.esc(n.architectural_group_tr)}</div>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?J("actionExitIsolate"):J("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderPilotDomeStrip(n,null)}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderDomeSubcomponent(e,t,n){const i=this.repo.getPilotDomeById(t.pub_id);let s="";if(this.activeTab==="general")s=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kubbe Alt Bileşeni</h3></div>
          <table class="kv-table">
            <tr><th>Türkçe Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Adı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Bağlı Kubbe</th><td>${this.esc(t.name)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const a=n.geometry_approx;s=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık)</h3></div>
          <table class="kv-table">
            <tr><th>Katman Türü</th><td>${this.esc(n.layer_badge_tr||"Mimari Yüzey Bölgesi")}</td></tr>
            <tr><th>Bağlı Kubbe</th><td>${this.esc(t.name)}</td></tr>
            <tr><th>Yaklaşık Katman Yüksekliği</th><td class="mono">${this.fmtM(a?.height_m)}</td></tr>
            <tr><th>Yaklaşık Yüzey Alanı</th><td class="mono">${a?.surface_area_m2!=null?`~${a.surface_area_m2.toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
          ${a?.geometry_note?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(a.geometry_note)}</div>`:""}
          ${this.renderScaleCaveat(!1)}
        </div>`}else this.activeTab==="material"?s=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme / Katman</th><td><strong>${this.esc(n.material_name_tr||"Belgelenmemiş")}</strong></td></tr>
            <tr><th>Tedarik / Köken Kaydı</th><td>${this.esc(n.material_origin_procurement||"Belgelenmemiş (tekil bileşen için arşiv kaydı yok)")}</td></tr>
            <tr><th>Yapım Tekniği</th><td>${this.esc(n.historical_construction_technique||"Belgelenmemiş")}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari İşlev</h3></div><p style="font-size:12px;margin:0;">${this.esc(n.architectural_function)}</p></div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:s=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${this.esc(n.highlight_color_hex)};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.layer_badge_tr||"Kubbe Parçası")}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(t.pub_id)}">Ana Kubbeye Dön</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderPilotDomeStrip(i,n.semantic_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${s}</div>
      </div>
    `,this.bindActions()}renderLinkedDomePhysical(e,t,n){const i=this.repo.getPilotDomeById(n.parent_dome_id);let s="";if(this.activeTab==="general")s=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Yapı Elemanı Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>Bağlı Kubbe</th><td><button class="inline-link-btn mono" data-phys-id="${this.esc(n.parent_dome_id)}">${this.esc(n.parent_dome_id)}</button></td></tr>
            <tr><th>Mimari İşlevi</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const a=n.geometry_summary;s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık)</h3></div>
        <table class="kv-table">
          <tr><th>Eleman Rolü</th><td>${n.is_metal_component?"Kubbe Tepe Alemi":"Kubbe Geçiş / Pandantif Elemanı"}</td></tr>
          <tr><th>Yaklaşık Yükseklik</th><td class="mono">${this.fmtM(a?.height_m)}</td></tr>
          ${a?.extent_x_m!=null&&a?.extent_y_m!=null?`<tr><th>Yaklaşık Yatay Plan Zarfı</th><td class="mono">~${a.extent_x_m.toFixed(3)} m × ~${a.extent_y_m.toFixed(3)} m</td></tr>`:""}
          ${a?.modeling_basis?`<tr><th>Modelleme Dayanağı</th><td>${this.esc(a.modeling_basis)}</td></tr>`:""}
        </table>
        ${this.renderScaleCaveat(!n.is_metal_component)}
        </div>`}else this.activeTab==="material"?s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
        <table class="kv-table">
          ${Object.entries(n.material_and_technique).map(([a,o])=>`<tr><th>${this.esc(this.humanizeKey(a))}</th><td>${this.esc(o)}</td></tr>`).join("")}
        </table></div>`:this.activeTab==="heritage"?s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bağlam</h3></div><p style="font-size:12px;margin:0;">${this.esc(n.architectural_function)}</p></div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${n.is_metal_component?"#a16207":"#7c3aed"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.short_label)}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(n.parent_dome_id)}">Ana Kubbe (${this.esc(n.parent_dome_id)})</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?J("actionExitIsolate"):J("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderPilotDomeStrip(i,t.pub_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${s}</div>
      </div>
    `,this.bindActions()}renderNonPilotDomeInventory(e,t,n){const i=`
      <div class="sec-block">
        <div class="sec-header"><h3 class="sec-title">Kubbe Özeti</h3></div>
        <table class="kv-table">
          <tr><th>Kubbe Kimliği</th><td><strong>${this.esc(n.dome_id)}</strong></td></tr>
          <tr><th>Mimari Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
          <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
          <tr><th>Süsleme</th><td>${this.esc(n.decorative_category_tr||"—")}</td></tr>
          <tr><th>İlişkili Sütunlar</th><td class="mono">${this.esc(n.linked_columns.join(", ")||"—")}</td></tr>
        </table>
      </div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">Revak Kubbesi</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs heritage" data-open-dome-inv="true">28 Kubbe Planı</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${i}
      </div>`,this.bindActions()}renderArchPendStrip(e,t){return`
      <div class="c08-sub-strip">
        <div class="c08-sub-strip-head">
          <span>${this.esc(e.element_id)} Alt Bölgeleri</span>
        </div>
        <div class="c08-sub-pills">
          <button class="c08-pill ${t===null?"active parent":""}" data-phys-id="${this.esc(e.pub_id)}">Ana Eleman</button>
          ${e.subcomponents.map(n=>`
            <button class="c08-pill ${t===n.semantic_id?"active":""}"
              data-ap-sub="${this.esc(n.semantic_id)}"
              style="--pill-accent:${this.esc(n.highlight_color_hex)};">
              <span class="c08-dot" style="background:${this.esc(n.highlight_color_hex)};"></span>
              ${this.esc(n.name_tr)}
            </button>`).join("")}
          ${e.linked_tierod_pub_id?`<button class="c08-pill ifc-link-pill" data-phys-id="${this.esc(e.linked_tierod_pub_id)}">Gergi: ${this.esc(e.linked_tierod_pub_id)}</button>`:""}
        </div>
        <div class="dome-cam-strip">
          <button class="btn-xs primary" data-ap-cam="${this.esc(e.element_id)}">Yakın Görünüm</button>
          <button class="btn-xs heritage" data-open-ap-inv="true">Kemer & Pandantif Envanteri</button>
        </div>
      </div>
    `}renderPilotArchPendentiveParent(e,t,n){let i="";if(this.activeTab==="general")i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari Kimlik</h3></div>
          <table class="kv-table">
            <tr><th>Başlık</th><td><strong>${this.esc(n.title_tr)}</strong></td></tr>
            <tr><th>Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function_tr)}</td></tr>
            <tr><th>İlişkili Sütunlar</th><td class="mono">${this.esc(n.linked_columns.join(", ")||"—")}</td></tr>
            <tr><th>İlişkili Kubbeler</th><td class="mono">${this.esc(n.linked_domes.join(", ")||"—")}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const s=n.geometry_summary??{},a=c=>typeof s[c]=="number"?s[c]:null,o=c=>typeof s[c]=="string"?s[c]:"";n.element_kind==="arch"?i=`
          <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
            <table class="kv-table">
              <tr><th>Yaklaşık İç Açıklık</th><td class="mono">${this.fmtM(a("clear_inner_span_m"))}</td></tr>
              <tr><th>Yaklaşık Dış Açıklık</th><td class="mono">${this.fmtM(a("outer_span_m"))}</td></tr>
              <tr><th>Yaklaşık Kemer Yükselimi</th><td class="mono">${this.fmtM(a("clear_rise_m"))}</td></tr>
              <tr><th>Yaklaşık Karın (Soffit) Genişliği</th><td class="mono">${this.fmtM(a("soffit_width_m"))}</td></tr>
              <tr><th>Yaklaşık Kemer Kalınlığı</th><td class="mono">${this.fmtM(a("arch_ring_depth_m"))}</td></tr>
              <tr><th>Avlu Zemininden Üzengi Yüksekliği (Yaklaşık)</th><td class="mono">${this.fmtM(a("springing_above_courtyard_m"))}</td></tr>
              <tr><th>Avlu Zemininden Tepe Yüksekliği (Yaklaşık)</th><td class="mono">${this.fmtM(a("crown_above_courtyard_m"))}</td></tr>
              <tr><th>Yaklaşık Yüzey Alanı</th><td class="mono">${a("surface_area_m2")!=null?`~${a("surface_area_m2").toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            </table>
            ${o("literature_comparison_note")?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(o("literature_comparison_note"))}</div>`:""}
            ${this.renderScaleCaveat(!1)}
          </div>`:i=`
          <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
            <table class="kv-table">
              <tr><th>Yaklaşık Yükseklik</th><td class="mono">${this.fmtM(a("height_m"))}</td></tr>
              <tr><th>Yaklaşık Plan Yayılımı</th><td class="mono">${a("plan_dim_x_m")!=null&&a("plan_dim_y_m")!=null?`~${a("plan_dim_x_m").toFixed(3)} m × ~${a("plan_dim_y_m").toFixed(3)} m`:"Belgelenmemiş"}</td></tr>
              <tr><th>Yaklaşık Yüzey Alanı</th><td class="mono">${a("surface_area_m2")!=null?`~${a("surface_area_m2").toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            </table>
            ${o("shell_thickness_caveat")?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(o("shell_thickness_caveat"))}</div>`:""}
            ${this.renderScaleCaveat(!0)}
          </div>`}else this.activeTab==="material"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            ${Object.entries(n.material_and_construction).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>`:this.activeTab==="heritage"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bağlam</h3></div>
          <table class="kv-table">
            ${Object.entries(n.historical_and_architectural).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Akademik Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${n.element_kind==="pendentive"?"#6d28d9":"#b45309"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${n.element_kind==="pendentive"?"Pandantif Geçiş":"Revak Kemeri"}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div style="font-size:11px;color:var(--text-secondary);">${this.esc(n.architectural_group_tr)}</div>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?J("actionExitIsolate"):J("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderArchPendStrip(n,null)}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderArchPendentiveSubcomponent(e,t,n){const i=this.repo.getPilotArchPendentiveById(t.pub_id);let s="";if(this.activeTab==="general")s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Alt Bölge Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Türkçe Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Adı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Katman Türü</th><td>${this.esc(n.layer_badge_tr||"Mimari Alt Bölge")}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="geometry"){const a=n.geometry_approx;s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık)</h3></div>
          <table class="kv-table">
            <tr><th>Katman Türü</th><td>${this.esc(n.layer_badge_tr||"Mimari Alt Bölge")}</td></tr>
            <tr><th>Yaklaşık Bölge Yüksekliği</th><td class="mono">${this.fmtM(a?.height_m)}</td></tr>
            <tr><th>Yaklaşık Yüzey Alanı</th><td class="mono">${a?.surface_area_m2!=null?`~${a.surface_area_m2.toFixed(2)} m²`:"Belgelenmemiş"}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
          ${this.renderScaleCaveat(!1)}
        </div>`}else this.activeTab==="material"?s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme</th><td><strong>${this.esc(n.material_name_tr||"Belgelenmemiş")}</strong></td></tr>
            ${n.material_layer_note?`<tr><th>Katman Notu</th><td>${this.esc(n.material_layer_note)}</td></tr>`:""}
            <tr><th>Yapım Tekniği</th><td>${this.esc(n.historical_construction_technique||"Belgelenmemiş")}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari İşlev & Belirsizlikler</h3></div>
          <p style="font-size:12px;margin:0 0 8px;">${this.esc(n.architectural_function)}</p>
          ${n.uncertainties?`<div class="uncertainty-box">${this.esc(n.uncertainties)}</div>`:""}
        </div>`:s=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Akademik Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${this.esc(n.highlight_color_hex)};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.layer_badge_tr)}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(t.pub_id)}">Ana Elemana Dön</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderArchPendStrip(i,n.semantic_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${s}</div>
      </div>
    `,this.bindActions()}renderTieRodHeritage(e,t,n){let i="";if(this.activeTab==="general")i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Metal Gergi Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Başlık</th><td><strong>${this.esc(n.title_tr)}</strong></td></tr>
            <tr><th>Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function_tr)}</td></tr>
            ${n.linked_arch_pub_id?`<tr><th>İlişkili Kemer</th><td><button class="inline-link-btn mono" data-phys-id="${this.esc(n.linked_arch_pub_id)}">${this.esc(n.linked_arch_pub_id)}</button></td></tr>`:""}
          </table>
        </div>`;else if(this.activeTab==="geometry"){const s=n.geometry_summary??{},a=l=>typeof s[l]=="number"?s[l]:null,o=a("section_width_m"),c=a("section_height_m");i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık)</h3></div>
          <table class="kv-table">
            <tr><th>Yaklaşık Gergi Uzunluğu</th><td class="mono">${this.fmtM(a("length_m"))}</td></tr>
            <tr><th>Model Kesit Zarfı (Yaklaşık)</th><td class="mono">${o!=null&&c!=null?`~${(o*100).toFixed(1)} × ~${(c*100).toFixed(1)} cm (kumpas ölçüsü değildir)`:"Belgelenmemiş"}</td></tr>
            <tr><th>Avlu Zemininden Yükseklik (Yaklaşık)</th><td class="mono">${this.fmtM(a("z_above_courtyard_m"))}</td></tr>
          </table>
          ${typeof s.section_caveat_tr=="string"&&s.section_caveat_tr?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(String(s.section_caveat_tr))}</div>`:""}
          ${this.renderScaleCaveat(!0)}
        </div>`}else this.activeTab==="material"?i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div><table class="kv-table">${Object.entries(n.material_and_construction).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}</table></div>`:this.activeTab==="heritage"?i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Bağlam</h3></div><table class="kv-table">${Object.entries(n.historical_and_architectural).map(([s,a])=>`<tr><th>${this.esc(this.humanizeKey(s))}</th><td>${this.esc(a)}</td></tr>`).join("")}</table></div>`:i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`;this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:#334155;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-measured">Dövme Demir Gergi</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderPhysical(e,t){const n=this.repo.getColumnHeritageById(t.pub_id),i=n?.parent_heritage??null,s=this.evidenceBadgeClass(t.evidence_category),a=t.material_attributions.length>0?t.material_attributions.map(c=>`
          <div class="attr-card">
            <div style="font-weight:700;">${this.esc(c.material_id)}</div>
            <div style="color:var(--text-secondary);">Yazar: ${this.esc(c.author)} • Lisans: <strong>${this.esc(c.license)}</strong></div>
            ${c.notes?`<div style="margin-top:3px;font-size:11px;color:var(--text-muted);">${this.esc(c.notes)}</div>`:""}
            ${c.url?`<div style="margin-top:4px;"><a href="${this.esc(c.url)}" target="_blank" rel="noopener noreferrer">${J("openWikimediaSource")} ↗</a></div>`:""}
          </div>`).join(""):`<div style="font-size:11.5px;color:var(--text-muted);">${J("noAttributions")}</div>`;let o="";if(this.activeTab==="general")o=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Eleman Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Eleman Adı</th><td><strong>${this.esc(t.name)}</strong></td></tr>
            <tr><th>${J("fieldIfcClass")}</th><td class="mono">${this.esc(t.ifc_class)}</td></tr>
            <tr><th>${J("fieldCategory")}</th><td>${cr(t.category)}</td></tr>
            <tr><th>${J("fieldWing")}</th><td>${this.esc(t.wing)}</td></tr>
            ${i?`<tr><th>Coğrafi Yön</th><td>${this.esc(i.true_geo_direction)}</td></tr>`:""}
            ${i?`<tr><th>Mimari Bölge</th><td>${this.esc(i.architectural_zone)}</td></tr>`:""}
          </table>
        </div>`;else if(this.activeTab==="geometry")if(n&&i){const c=n.geometry_summary;o=`
          <div class="sec-block">
            <div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
            <table class="kv-table">
              <tr><th>Yaklaşık Toplam Model Yüksekliği</th><td class="mono">${this.fmtM(c?.height_model_m)}</td></tr>
              <tr><th>Yaklaşık Gövde Model Yüksekliği</th><td class="mono">${this.fmtM(c?.shaft_height_model_m)}</td></tr>
              ${c?.shaft_height_celik_m?`<tr><th>Literatür Gövde Boyu (Çelik 2001)</th><td class="mono">${this.esc(c.shaft_height_celik_m)} m</td></tr>`:""}
              <tr><th>Yaklaşık Model Çapı (Taban / Orta / Üst)</th><td class="mono">${c?.d_base_approx_m!=null?`~${c.d_base_approx_m.toFixed(3)} / ~${(c.d_mid_approx_m??0).toFixed(3)} / ~${(c.d_top_approx_m??0).toFixed(3)} m`:"Belgelenmemiş"}</td></tr>
              ${c?.celik_base_diameter_m?`<tr><th>Literatür Çap Kaydı (Çelik 2001)</th><td class="mono">${this.esc(c.celik_base_diameter_m)} m</td></tr>`:""}
              <tr><th>Başlık Tipi</th><td>${this.esc(i.capital_type)}</td></tr>
              ${c?.profile_class?`<tr><th>Profil Sınıfı</th><td>${this.esc(c.profile_class)}</td></tr>`:""}
            </table>
            ${c?.geometric_evidence_note?`<div class="attr-card" style="margin-top:8px;font-size:11px;color:var(--text-secondary);">${this.esc(c.geometric_evidence_note)}</div>`:""}
            ${this.renderScaleCaveat(!1)}
          </div>`}else o=`
          <div class="sec-block">
            <div class="sec-header"><h3 class="sec-title">Mimari ve Geometrik Özellikler (Yaklaşık Model Ölçüleri)</h3></div>
            ${this.renderGenericDimensionsTable(t)}
            ${this.renderScaleCaveat(t.dimensions_approx?!t.dimensions_approx.thickness_verified:!0)}
          </div>`;else if(this.activeTab==="material")o=i?`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Tarihî Taş Adı</th><td><strong>${this.esc(i.historical_stone_name_ottoman)}</strong></td></tr>
            <tr><th>Jeolojik Durum</th><td>${this.esc(i.geological_type)}</td></tr>
            <tr><th>Ocak / Köken Ref.</th><td>${this.esc(i.geological_quarry_origin)}</td></tr>
            <tr><th>Devşirme Durumu</th><td>${this.esc(i.is_spolia)} (${this.esc(i.spolia_procurement_site_or_region)})</td></tr>
            <tr><th>Başlık Malzemesi</th><td>${this.esc(i.capital_material)} — ${this.esc(i.capital_type)}</td></tr>
            <tr><th>Bilezikler (Arşiv & Güncel)</th><td>${this.esc(i.collars_archival_record)}${i.collars_present_day_verification?` • ${this.esc(i.collars_present_day_verification)}`:""}</td></tr>
            <tr><th>Kaide ve Seki</th><td>${this.esc(i.base_and_stylobate)}</td></tr>
            ${i.other_components?`<tr><th>Diğer Yapısal Detaylar</th><td>${this.esc(i.other_components)}</td></tr>`:""}
          </table>
        </div>`:`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Yüzey ve Malzeme Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Atanan PBR Yüzey Dokuları</th><td class="mono">${this.esc(t.pbr_materials.join(", ")||"Belgelenmemiş")}</td></tr>
            <tr><th>Belgelenen / Öngörülen Malzeme</th><td>${this.esc(t.heritage_meta.Material||t.material_note||"Belgelenmemiş (yerinde malzeme testi yapılmamıştır)")}</td></tr>
            <tr><th>Malzeme / Gözlem Notu</th><td>${this.esc(t.material_note||"Belgelenmemiş")}</td></tr>
          </table>
        </div>`;else if(this.activeTab==="heritage")o=i?`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bilgi</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Önemi</th><td>${this.esc(i.historical_architectural_significance)}</td></tr>
            <tr><th>Arşivsel Kayıt</th><td>${this.esc(i.archival_historical_material_record)}</td></tr>
            ${i.present_day_verification_status?`<tr><th>Güncel Durum Değerlendirmesi</th><td>${this.esc(i.present_day_verification_status)}</td></tr>`:""}
          </table>
        </div>`:`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî Bağlam ve Mimari İşlev</h3></div>
          <table class="kv-table">
            <tr><th>Yapı / Külliye</th><td>${this.esc(t.heritage_meta.Building||"Süleymaniye Camii Külliyesi")}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(t.heritage_meta.Architectural_Function||t.heritage_meta.Heritage_Element_Type||cr(t.category))}</td></tr>
            <tr><th>Yapım / Onarım Tarihi</th><td>${this.esc(t.heritage_meta.Construction_Date||t.heritage_meta.ConstructionDate||"Belgelenmemiş (tekil eleman için arşiv tarih kaydı yok)")}</td></tr>
            <tr><th>Korunma Durumu</th><td>${this.esc(t.heritage_meta.Conservation_Condition||"Belgelenmemiş (yerinde konservasyon raporu yok)")}</td></tr>
            <tr><th>Tarihî / Mimari Not</th><td>${this.esc(t.heritage_meta.HistoricalNote||t.material_note||"Süleymaniye Camii avlusu yapısal/mimari elemanıdır.")}</td></tr>
          </table>
        </div>`;else{const c=i?.academic_sources&&i.academic_sources.length>0?this.renderCitationsHtml(i.academic_sources):"";o=`
        ${i?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Kanıt Düzeyi</h3></div><div class="attr-card"><span class="ev-pill ev-${i.historical_evidence_level}">Kanıt Düzeyi ${i.historical_evidence_level}</span><div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(i.evidence_level_rationale)}</div></div></div>`:""}
        ${c?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${c}</div>`:""}
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">${J("sectionAttributionAndEvidence")}</h3></div>${a}</div>`}this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge ${s}">${Cr(t.evidence_category)}</span>
            ${i?`<span class="ev-pill ev-${i.historical_evidence_level}">Kanıt: ${i.historical_evidence_level}</span>`:`<span class="badge badge-unverified">${J("inspectorTypePhysical")}</span>`}
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?J("actionExitIsolate"):J("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        ${n?this.renderColumnSubcomponentStrip(n,null):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${o}</div>
      </div>
    `,this.bindActions()}renderOverlay(e,t){const n=this.evidenceBadgeClass(t.evidence_category);this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero overlay-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="badge ${n}">${Cr(t.evidence_category)}</span>
            <span class="badge badge-derived">${J("inspectorTypeOverlay")}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${J("actionFocus")}</button>
            <button class="btn-xs" data-act="clear">${J("actionClearSelection")}</button>
          </div>
        </div>
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">${J("sectionAttributionAndEvidence")}</h3></div>
          <table class="kv-table">
            <tr><th>${J("fieldEvidenceCategory")}</th><td>${Cr(t.evidence_category)}</td></tr>
            <tr><th>Güven Düzeyi</th><td>${this.esc(t.confidence)}</td></tr>
            <tr><th>Yazar</th><td>${this.esc(t.author)}</td></tr>
            <tr><th>Lisans</th><td><span class="badge badge-photo">${this.esc(t.license)}</span></td></tr>
            <tr><th>Kaynak</th><td>${this.esc(t.source_reference)}</td></tr>
            ${t.notes?`<tr><th>Not</th><td>${this.esc(t.notes)}</td></tr>`:""}
          </table>
          ${t.canonical_url?`<div style="margin-top:8px;"><a href="${this.esc(t.canonical_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary);font-weight:600;text-decoration:none;">${J("openWikimediaSource")} ↗</a></div>`:""}
        </div>
      </div>
    `,this.bindActions()}bindActions(){this.container.querySelector("[data-close-right]")?.addEventListener("click",()=>this.cb.onCloseMobile?.()),this.container.querySelector('[data-act="focus"]')?.addEventListener("click",()=>{this.cb.onFocus(),this.cb.onCloseMobile?.()}),this.container.querySelector('[data-act="isolate"]')?.addEventListener("click",()=>{this.isolated=this.cb.onToggleIsolate(),this.render()}),this.container.querySelector('[data-act="clear"]')?.addEventListener("click",()=>this.cb.onClearSelection()),this.container.querySelectorAll("[data-insp-tab]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.inspTab;t&&t!==this.activeTab&&(this.activeTab=t,this.render())})}),this.container.querySelectorAll("[data-col-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.colSub&&this.cb.onSelectSubcomponent(e.dataset.colSub,!1)})}),this.container.querySelectorAll("[data-col-parent]").forEach(e=>{e.addEventListener("click",()=>this.cb.onSelectParentColumn(!1))}),this.container.querySelectorAll("[data-dome-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.domeSub&&this.cb.onSelectDomeSubcomponent(e.dataset.domeSub,!1)})}),this.container.querySelectorAll("[data-phys-id]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.physId&&this.cb.onSelectPhysicalById(e.dataset.physId,!1)})}),this.container.querySelectorAll("[data-dome-cam]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.domeCam,n=e.dataset.domeView||"outer";t&&(this.cb.onFocusDomeView(t,n,!1),this.cb.onCloseMobile?.())})}),this.container.querySelectorAll("[data-open-dome-inv]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onOpenDomeInventory(),this.cb.onCloseMobile?.()})}),this.container.querySelectorAll("[data-ap-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.apSub&&this.cb.onSelectArchPendentiveSubcomponent(e.dataset.apSub,!1)})}),this.container.querySelectorAll("[data-open-ap-inv]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onOpenArchPendentiveInventory(),this.cb.onCloseMobile?.()})}),this.container.querySelectorAll("[data-ap-cam]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.apCam&&(this.cb.onFocusArchPendentiveCloseUp(e.dataset.apCam,!1),this.cb.onCloseMobile?.())})})}fmtM(e){return e==null||Number.isNaN(e)?"Belgelenmemiş":`~${e.toFixed(3)} m`}renderScaleCaveat(e=!1){return`
      <div class="uncertainty-box" style="margin-top:8px;">
        <strong>Ölçü ve Kullanım Notu:</strong> Sunulan değerler 3B HBIM modelinden alınan yaklaşık ölçülerdir; bağımsız jeodezik kontrolü tamamlanmamış olup hassas mühendislik ölçümü yerine geçmez.${e?" Kabuk veya duvar kalınlığı parametrik model varsayımıdır.":""}
      </div>
    `}renderGenericDimensionsTable(e){const t=e.dimensions_approx;if(!t)return'<p style="font-size:11.5px;margin:0;">Bu eleman için model boyut bilgisi belgelenmemiştir.</p>';const n=[];return t.length_m!=null&&n.push(["Yaklaşık Uzunluk",`~${t.length_m.toFixed(3)} m`]),t.width_m!=null&&n.push(["Yaklaşık Genişlik",`~${t.width_m.toFixed(3)} m`]),t.clear_span_m!=null&&n.push(["Yaklaşık Açıklık",`~${t.clear_span_m.toFixed(3)} m`]),t.height_m!=null?n.push(["Yaklaşık Yükseklik",`~${t.height_m.toFixed(3)} m`]):t.extent_z_m!=null&&n.push(["Yaklaşık Düşey Yükseklik",`~${t.extent_z_m.toFixed(3)} m`]),t.depth_m!=null&&n.push(["Yaklaşık Derinlik",`~${t.depth_m.toFixed(3)} m`]),t.recess_depth_cm!=null&&n.push(["Yaklaşık Niş/Söve Derinliği",`~${t.recess_depth_cm.toFixed(1)} cm`]),t.thickness_m!=null&&n.push(["Model Kalınlığı",`~${t.thickness_m.toFixed(2)} m ${t.thickness_verified?"":"(doğrulanmamış model varsayımı)"}`]),t.extent_x_m!=null&&t.extent_y_m!=null&&t.length_m==null&&t.width_m==null&&n.push(["Yaklaşık Model Yatay Zarfı (X × Y)",`~${t.extent_x_m.toFixed(2)} m × ~${t.extent_y_m.toFixed(2)} m`]),t.surface_area_m2!=null&&n.push(["Yaklaşık Yüzey Alanı",`~${t.surface_area_m2.toFixed(2)} m²`]),t.plan_area_m2!=null&&n.push(["Yaklaşık Plan Alanı",`~${t.plan_area_m2.toFixed(2)} m²`]),n.push(["Görselleştirme Katmanı",Cr(e.evidence_category)]),t.modeling_method&&n.push(["Modelleme Yöntemi",t.modeling_method]),`<table class="kv-table">${n.map(([i,s])=>`<tr><th>${this.esc(i)}</th><td class="${s.startsWith("~")?"mono":""}">${this.esc(s)}</td></tr>`).join("")}</table>`}renderCitationsHtml(e){return!e||e.length===0?'<div style="font-size:11px;color:var(--text-muted);">Kaynak kaydı bulunmamaktadır.</div>':e.map(t=>`
      <div class="attr-card">
        <div style="font-weight:700;color:var(--text-primary);">${this.esc(t.citation)}</div>
        <div class="mono" style="font-size:10.5px;color:var(--accent-primary);margin-top:2px;">${this.esc(t.printed_pages)}</div>
        ${t.note?`<div style="font-size:11px;color:var(--text-secondary);margin-top:3px;">${this.esc(t.note)}</div>`:""}
      </div>`).join("")}humanizeKey(e){return e.replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}evidenceBadgeClass(e){return e==="Measured Geometry"?"badge-measured":e==="Photo-Referenced Appearance"?"badge-photo":e==="Interpretive Reconstruction"?"badge-interpretive":"badge-derived"}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class eM{cursorEl;cameraEl;navEl;measEl;perfEl;constructor(e){e.innerHTML=`
      <div class="status-group status-coords-group" title="${Wu}
${ju}">
        <span class="status-pill"><span class="status-label">İmleç (Yerel):</span> <span class="mono" data-st-cursor>—</span></span>
        <span class="status-pill"><span class="status-label">Kamera (Yerel):</span> <span class="mono" data-st-camera>—</span></span>
        <span class="status-pill status-axis-pill">+X Doğu • +Y Kuzey • +Z Yukarı (Avlu=0)</span>
      </div>
      <div class="status-group status-right-group">
        <span class="status-pill" data-st-nav>Mod: Model İnceleme</span>
        <span class="status-pill"><span class="status-label">Ölçüm:</span> <span data-st-meas>Pasif</span></span>
        <span class="status-pill" data-st-perf>FPS: --</span>
      </div>
    `,this.cursorEl=e.querySelector("[data-st-cursor]"),this.cameraEl=e.querySelector("[data-st-camera]"),this.navEl=e.querySelector("[data-st-nav]"),this.measEl=e.querySelector("[data-st-meas]"),this.perfEl=e.querySelector("[data-st-perf]")}updateNavMode(e){this.navEl.textContent=e==="walk"?"Mod: Sanal Gezi":"Mod: Model İnceleme"}updateMeasurementStatus(e){this.measEl.textContent=e}updateCursorLocal(e){this.cursorEl.textContent=e?bd(e):"—"}updateCameraLocal(e){this.cameraEl.textContent=bd(e)}updateTelemetry(e){this.perfEl.textContent=`${e.fps} FPS | ${e.drawCalls} DC | ${e.loadedPhysicalCount} Eleman | ${e.visibleOverlayCount}/${e.loadedOverlayCount} Süsleme`}}class tM{root;svgEl=null;camDot=null;camCone=null;selDot=null;planData=null;svgW=200;svgH=154;collapsed=!1;onTeleportRequest;constructor(e,t){this.onTeleportRequest=t,this.root=document.createElement("div"),this.root.className="minimap-card",this.root.innerHTML=`
      <div class="minimap-head">
        <span>${J("minimapTitle")}</span>
        <button class="btn-xs" data-action="toggle-minimap" title="Küçült/Büyüt">–</button>
      </div>
      <div class="minimap-svg-wrap">
        <svg viewBox="0 0 ${this.svgW} ${this.svgH}" xmlns="http://www.w3.org/2000/svg" title="${J("walkTeleportHint")}"></svg>
      </div>
      <div class="minimap-foot">
        <span>${J("walkTeleportHint")}</span>
        <span class="mono">2B</span>
      </div>
    `,e.appendChild(this.root),this.svgEl=this.root.querySelector("svg"),this.svgEl?.addEventListener("click",i=>{if(!this.svgEl||!this.onTeleportRequest)return;const s=this.svgEl.getBoundingClientRect(),a=(i.clientX-s.left)/s.width*this.svgW,o=(i.clientY-s.top)/s.height*this.svgH,[c,l]=this.svgToPlanPct(a,o);this.onTeleportRequest(c,l)});const n=this.root.querySelector('[data-action="toggle-minimap"]');n?.addEventListener("click",()=>{this.collapsed=!this.collapsed;const i=this.root.querySelector(".minimap-svg-wrap"),s=this.root.querySelector(".minimap-foot");i&&(i.style.display=this.collapsed?"none":"block"),s&&(s.style.display=this.collapsed?"none":"flex"),n&&(n.textContent=this.collapsed?"+":"–")})}setPlanData(e){this.planData=e,this.renderStaticPlan()}setCollapsed(e){this.collapsed=e;const t=this.root.querySelector(".minimap-svg-wrap"),n=this.root.querySelector(".minimap-foot"),i=this.root.querySelector('[data-action="toggle-minimap"]');t&&(t.style.display=e?"none":"block"),n&&(n.style.display=e?"none":"flex"),i&&(i.textContent=e?"+":"–")}planToSvg(e,t){const i=Math.min((this.svgW-24)/100,(this.svgH-24)/100),s=(this.svgW-100*i)*.5,a=(this.svgH-100*i)*.5;return[s+e*i,this.svgH-(a+t*i)]}svgToPlanPct(e,t){const i=Math.min((this.svgW-24)/100,(this.svgH-24)/100),s=(this.svgW-100*i)*.5,a=(this.svgH-100*i)*.5;return[(e-s)/i,(this.svgH-t-a)/i]}polyPoints(e){return e.map(([t,n])=>this.planToSvg(t,n).map(i=>i.toFixed(1)).join(",")).join(" ")}renderStaticPlan(){if(!this.svgEl||!this.planData)return;const e="http://www.w3.org/2000/svg";this.svgEl.innerHTML="";const t=(n,i)=>{const s=document.createElementNS(e,n);for(const[a,o]of Object.entries(i))s.setAttribute(a,o);return this.svgEl.appendChild(s),s};t("polygon",{points:this.polyPoints(this.planData.outer_footprint_plan),fill:"#dfd9cc",stroke:"#6c6558","stroke-width":"1.2"}),t("polygon",{points:this.polyPoints(this.planData.inner_courtyard_plan),fill:"#f9f7f2",stroke:"#999080","stroke-width":"0.9"});for(const n of this.planData.domes){const[i,s]=this.planToSvg(n.px,n.py);t("circle",{cx:i.toFixed(1),cy:s.toFixed(1),r:"4.6",fill:"#cad4de",stroke:"#7c8b99","stroke-width":"0.6",opacity:"0.85"})}for(const n of this.planData.columns){const[i,s]=this.planToSvg(n.px,n.py);t("circle",{cx:i.toFixed(1),cy:s.toFixed(1),r:"1.6",fill:"#5c4b3c"})}t("polygon",{points:this.polyPoints(this.planData.fountain_plan),fill:"#9a4f34",stroke:"#592919","stroke-width":"0.8"}),this.camCone=t("polygon",{points:"0,0 0,0 0,0",fill:"rgba(31, 77, 120, 0.24)",stroke:"rgba(31, 77, 120, 0.55)","stroke-width":"0.7"}),this.selDot=t("circle",{cx:"-20",cy:"-20",r:"4.2",fill:"#d48a28",stroke:"#ffffff","stroke-width":"1.2"}),this.camDot=t("circle",{cx:"100",cy:"77",r:"3.6",fill:"#1f4d78",stroke:"#ffffff","stroke-width":"1.3"})}updateCameraPlan(e,t,n,i){if(!this.camDot||!this.camCone)return;const[s,a]=this.planToSvg(e,t),[o,c]=this.planToSvg(n,i),l=Math.max(4,Math.min(this.svgW-4,s)),h=Math.max(4,Math.min(this.svgH-4,a));this.camDot.setAttribute("cx",l.toFixed(1)),this.camDot.setAttribute("cy",h.toFixed(1));const d=Math.atan2(c-h,o-l),u=24,f=.44,g=l+Math.cos(d-f)*u,y=h+Math.sin(d-f)*u,m=l+Math.cos(d+f)*u,p=h+Math.sin(d+f)*u;this.camCone.setAttribute("points",`${l.toFixed(1)},${h.toFixed(1)} ${g.toFixed(1)},${y.toFixed(1)} ${m.toFixed(1)},${p.toFixed(1)}`)}setSelectedPlanPos(e){if(!this.selDot)return;if(!e){this.selDot.setAttribute("cx","-20"),this.selDot.setAttribute("cy","-20");return}const[t,n]=this.planToSvg(e[0],e[1]);this.selDot.setAttribute("cx",t.toFixed(1)),this.selDot.setAttribute("cy",n.toFixed(1))}}const Ni={son_cemaat_center:"#9a3412",son_cemaat_high:"#b45309",side_portico:"#475569",nw_raised:"#1d4ed8",nw_standard:"#0f766e",shared_corners:"#b91c1c"},nM={son_cemaat_center:"Merkez (D05)",son_cemaat_high:"Son Cemaat",side_portico:"Yan Revak",nw_raised:"KB Yüks.",nw_standard:"KB Std.",shared_corners:"Ortak Köşe"};class iM{root;cb;data=null;open=!1;activeTab="plan";filter="all";selectedPubId=null;constructor(e,t){this.cb=t,this.root=document.createElement("div"),this.root.className="dome-inv-panel hidden",this.root.dataset.domeInvPanel="true",e.appendChild(this.root),this.render()}setData(e){this.data=e,this.render()}setOpen(e){this.open=e,this.root.classList.toggle("hidden",!e),e&&this.render()}isOpen(){return this.open}setSelectedId(e){this.selectedPubId=e,this.open&&this.render()}resolveSixGroup(e){return e.six_group_code?e.six_group_code:e.is_shared_corner?"shared_corners":e.dome_id==="Dome_05"?"son_cemaat_center":"side_portico"}getFilteredDomes(){if(!this.data)return[];const e=this.data.inventory_28_domes;return this.filter==="all"?e:e.filter(t=>this.resolveSixGroup(t)===this.filter)}renderCourtyardPlanSvg(e){const t=e.plan_geometry,n=([o,c])=>[6+o*.88,100-(6+c*.88)],i=o=>o.map(c=>n(c).map(l=>l.toFixed(2)).join(",")).join(" "),s=new Set(this.getFilteredDomes().map(o=>o.pub_id)),a=e.inventory_28_domes.map(o=>{const[c,l]=n(o.plan_sxy),h=o.dome_id==="Dome_05"?4.2:o.six_group_code==="son_cemaat_high"?3.5:3,d=this.resolveSixGroup(o),u=Ni[d],f=this.selectedPubId===o.pub_id,g=!s.has(o.pub_id),y=o.dome_id.replace("Dome_","");return`
          <g class="dome-svg-node ${f?"selected":""} ${g?"dimmed":""}"
             data-plan-dome-id="${this.esc(o.pub_id)}" style="cursor:pointer;">
            <title>${this.esc(o.dome_id)} (${this.esc(o.six_group_label_tr||o.architectural_group_tr)})${o.is_shared_corner?" [ORTAK KÖŞE]":""}</title>
            ${o.is_shared_corner?`<circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${(h+.95).toFixed(2)}" fill="none" stroke="#991b1b" stroke-width="0.55" stroke-dasharray="1.3 0.8" />`:""}
            ${f?`<circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${(h+1.5).toFixed(2)}" fill="none" stroke="#eab308" stroke-width="0.95" />`:""}
            <circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${h.toFixed(2)}"
              fill="${u}" fill-opacity="${g?"0.22":"0.92"}"
              stroke="${f?"#ffffff":"#1e293b"}" stroke-width="${f?"0.6":"0.35"}" />
            <text x="${c.toFixed(2)}" y="${(l+.9).toFixed(2)}" text-anchor="middle" font-size="2.6" font-weight="700" fill="#ffffff" pointer-events="none">${y}</text>
          </g>
        `}).join("");return`
      <div class="dome-plan-wrap">
        <svg viewBox="0 0 100 100" class="dome-plan-svg" role="img" aria-label="28 Kubbe Numaralandırılmış Avlu Planı">
          <rect x="0" y="0" width="100" height="100" fill="#f4f1ea" />
          <polygon points="${i(t.outer_footprint_plan)}" fill="#e9e3d5" stroke="#8b7d65" stroke-width="0.5" />
          <polygon points="${i(t.inner_courtyard_plan)}" fill="#faf8f3" stroke="#b3a68e" stroke-width="0.4" />
          <polygon points="${i(t.fountain_plan)}" fill="#d7cfc0" stroke="#7c6e58" stroke-width="0.4" />
          ${a}
        </svg>
        <div class="dome-plan-legend">
          <span><i style="background:${Ni.son_cemaat_center}"></i>Merkez (1)</span>
          <span><i style="background:${Ni.son_cemaat_high}"></i>Son Cemaat (6)</span>
          <span><i style="background:${Ni.side_portico}"></i>Yan Revak (10)</span>
          <span><i style="background:${Ni.nw_raised}"></i>KB Yüks. (3)</span>
          <span><i style="background:${Ni.nw_standard}"></i>KB Std. (4)</span>
          <span><i class="ring-corner"></i>Ortak Köşe (4)</span>
        </div>
      </div>
    `}renderGroupComparisonTab(e){return`
      <div class="dome-group-cards">
        ${(e.group_comparison_stats??[]).map(n=>`
          <div class="dome-grp-card" style="border-left-color:${n.color_hex};">
            <div class="dome-grp-card-head">
              <strong>${this.esc(n.label_tr)}</strong>
              <button class="dome-filter-pill" data-jump-group-filter="${n.group_code}">Planda Göster (${n.count})</button>
            </div>
            <p class="dome-grp-desc">${this.esc(n.why_dimensions_differ)}</p>
            <div class="mono" style="font-size:9.5px;color:var(--text-muted);">Kubbeler: ${this.esc(n.dome_ids.join(", "))}</div>
          </div>
        `).join("")}
      </div>
    `}renderWhy28Svg(){const c=[];for(let l=0;l<7;l++)for(let h=0;h<9;h++){if(!(l===0||l===6||h===0||h===8))continue;const u=(l===0||l===6)&&(h===0||h===8),g=l===0&&h===4?"#9a3412":u?"#b91c1c":l===0?"#b45309":l===6&&h>=3&&h<=5?"#1d4ed8":"#475569";c.push(`<rect x="${28+h*24+2}" y="${24+l*24+2}" width="20" height="20" rx="4" fill="${g}" fill-opacity="0.88" stroke="${u?"#fee2e2":"#ffffff"}" stroke-width="${u?"1.4":"0.8"}" />`)}return`
      <svg viewBox="0 0 272 244" class="why28-svg" role="img" aria-label="9 + 9 + 7 + 7 - 4 = 28 avlu revak şeması">
        <rect x="0" y="0" width="272" height="244" rx="6" fill="#faf7f0" stroke="#dfd6c5" />
        <text x="${272/2}" y="15" text-anchor="middle" font-size="9" font-weight="700" fill="#9a3412">Kuzey Cephesi / Son Cemaat (9 Birim)</text>
        ${c.join("")}
        <text x="${272/2}" y="208" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Karşı Revak / Dış Avlu Girişi (9 Birim)</text>
      </svg>
    `}renderWhy28Tab(e){const t=e.why_28_domes;return`
      <div class="why28-box">
        <h4>Süleymaniye Avlusunda Neden 28 Kubbe Vardır?</h4>
        ${this.renderWhy28Svg()}
        <div class="why28-formula-pill">${this.esc(t.bay_layout_formula)}</div>
        <p class="why28-text"><strong>Mimari ve Plan Düzensel Gerekçe:</strong> ${this.esc(t.architectural_rationale_tr)}</p>
        <p class="why28-text"><strong>Sembolik / Dinî Anlam İddiaları:</strong> ${this.esc(t.symbolic_narrative_evaluation_tr)}</p>
        <div class="why28-sources">
          ${t.academic_sources.map(n=>`<div class="why28-src-item"><strong>${this.esc(n.citation)}</strong> <span class="mono">(${this.esc(n.printed_pages)})</span></div>`).join("")}
        </div>
      </div>
    `}render(){if(!this.data){this.root.innerHTML='<div class="dome-inv-head"><span>28 Kubbe Envanteri</span><button class="btn-xs" data-dome-inv-close>×</button></div><div class="dome-inv-body">Yükleniyor...</div>',this.root.querySelector("[data-dome-inv-close]")?.addEventListener("click",()=>this.cb.onClosePanel());return}const e=this.getFilteredDomes(),t=[{id:"all",label:"Tümü (28)"},{id:"son_cemaat_center",label:"Merkez (1)"},{id:"son_cemaat_high",label:"Son Cem. (6)"},{id:"side_portico",label:"Yan (10)"},{id:"nw_raised",label:"KB Yüks. (3)"},{id:"nw_standard",label:"KB Std. (4)"},{id:"shared_corners",label:"Köşeler (4)"}],n=this.activeTab==="why28"?this.renderWhy28Tab(this.data):this.activeTab==="groups"?this.renderGroupComparisonTab(this.data):`
            ${this.renderCourtyardPlanSvg(this.data)}
            <div class="dome-filter-bar">
              ${t.map(i=>`<button class="dome-filter-pill ${this.filter===i.id?"active":""}" data-dome-filter="${i.id}">${i.label}</button>`).join("")}
            </div>
            <div class="dome-table-wrap">
              <table class="dome-inv-table">
                <thead><tr><th>Kubbe</th><th>Grup & Konum</th><th>Süsleme</th><th>Kanıt</th></tr></thead>
                <tbody>
                  ${e.map(i=>{const s=this.resolveSixGroup(i);return`
                      <tr class="${this.selectedPubId===i.pub_id?"selected":""}" data-dome-row-id="${this.esc(i.pub_id)}">
                        <td><span class="grp-dot" style="background:${Ni[s]}"></span><strong>${this.esc(i.short_code)}</strong>${i.is_shared_corner?'<span class="corner-mini-tag">Köşe</span>':""}</td>
                        <td>${this.esc(nM[s])}</td>
                        <td>${this.esc(i.decorative_category_tr||"—")}</td>
                        <td><span class="ev-pill ev-${i.evidence_level}">${i.evidence_level}</span></td>
                      </tr>`}).join("")}
                </tbody>
              </table>
            </div>
          `;this.root.innerHTML=`
      <div class="dome-inv-head">
        <span>28 Kubbe Mimari Envanteri</span>
        <button class="btn-xs" data-dome-inv-close>×</button>
      </div>
      <div class="dome-inv-tabs dome-inv-tabs-3">
        <button class="dome-inv-tab ${this.activeTab==="plan"?"active":""}" data-dome-tab="plan">Avlu Planı</button>
        <button class="dome-inv-tab ${this.activeTab==="groups"?"active":""}" data-dome-tab="groups">6 Grup</button>
        <button class="dome-inv-tab ${this.activeTab==="why28"?"active":""}" data-dome-tab="why28">Neden 28?</button>
      </div>
      <div class="dome-inv-body">${n}</div>
    `,this.root.querySelector("[data-dome-inv-close]")?.addEventListener("click",()=>this.cb.onClosePanel()),this.root.querySelectorAll("[data-dome-tab]").forEach(i=>{i.addEventListener("click",()=>{this.activeTab=i.dataset.domeTab,this.render()})}),this.root.querySelectorAll("[data-dome-filter]").forEach(i=>{i.addEventListener("click",()=>{this.filter=i.dataset.domeFilter,this.render()})}),this.root.querySelectorAll("[data-jump-group-filter]").forEach(i=>{i.addEventListener("click",()=>{this.filter=i.dataset.jumpGroupFilter,this.activeTab="plan",this.render()})}),this.root.querySelectorAll("[data-plan-dome-id], [data-dome-row-id]").forEach(i=>{i.addEventListener("click",()=>{const s=i.dataset.planDomeId||i.dataset.domeRowId;s&&this.cb.onSelectDome(s)})})}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class sM{root;cb;data=null;open=!1;filter="arcade";selectedPubId=null;constructor(e,t){this.cb=t,this.root=document.createElement("div"),this.root.className="dome-inv-panel ap-inv-panel hidden",this.root.dataset.archPendInvPanel="true",e.appendChild(this.root),this.render()}setData(e){this.data=e,this.render()}setOpen(e){this.open=e,this.root.classList.toggle("hidden",!e),e&&this.render()}isOpen(){return this.open}setSelectedId(e){this.selectedPubId=e,e&&this.data&&(this.data.inventory_24_arcade_arches.some(t=>t.pub_id===e)?this.filter="arcade":this.data.inventory_28_transverse_arches.some(t=>t.pub_id===e)?this.filter="transverse":this.data.inventory_28_pendentive_units.some(t=>t.pub_id===e)?this.filter="pendentive":this.data.inventory_37_tierods.some(t=>t.pub_id===e)&&(this.filter="tierod")),this.open&&this.render()}renderPlanSvg(e){const t=e.plan_geometry,n=([c,l])=>[6+c*.88,100-(6+l*.88)],i=c=>c.map(l=>n(l).map(h=>h.toFixed(2)).join(",")).join(" "),s=this.filter==="arcade"?e.inventory_24_arcade_arches:this.filter==="transverse"?e.inventory_28_transverse_arches:this.filter==="pendentive"?e.inventory_28_pendentive_units:e.inventory_37_tierods,a=this.filter==="arcade"?"#b45309":this.filter==="transverse"?"#0f766e":this.filter==="pendentive"?"#6d28d9":"#1e293b",o=s.filter(c=>c.plan_sxy).map(c=>{const[l,h]=n(c.plan_sxy),d=this.selectedPubId===c.pub_id;return`
          <g data-ap-id="${this.esc(c.pub_id)}" style="cursor:pointer;">
            <title>${this.esc(c.element_name)} • ${this.esc(c.wing_tr)}</title>
            ${d?`<circle cx="${l.toFixed(2)}" cy="${h.toFixed(2)}" r="4.2" fill="none" stroke="#eab308" stroke-width="0.95" />`:""}
            <circle cx="${l.toFixed(2)}" cy="${h.toFixed(2)}" r="${d?"3.1":"2.3"}" fill="${a}" stroke="#ffffff" stroke-width="0.35" />
          </g>
        `}).join("");return`
      <div class="dome-plan-wrap">
        <svg viewBox="0 0 100 100" class="dome-plan-svg" role="img" aria-label="Kemer, Pandantif ve Gergi Planı">
          <rect x="0" y="0" width="100" height="100" fill="#f4f1ea" />
          <polygon points="${i(t.outer_footprint_plan)}" fill="#e9e3d5" stroke="#8b7d65" stroke-width="0.5" />
          <polygon points="${i(t.inner_courtyard_plan)}" fill="#faf8f3" stroke="#b3a68e" stroke-width="0.4" />
          <polygon points="${i(t.fountain_plan)}" fill="#d7cfc0" stroke="#7c6e58" stroke-width="0.4" />
          ${o}
        </svg>
      </div>
    `}render(){if(!this.data){this.root.innerHTML='<div class="dome-inv-head"><span>Kemer, Pandantif ve Gergi</span><button class="btn-xs" data-ap-close>×</button></div><div class="dome-inv-body">Yükleniyor...</div>',this.root.querySelector("[data-ap-close]")?.addEventListener("click",()=>this.cb.onClosePanel());return}const e=this.filter==="arcade"?this.data.inventory_24_arcade_arches:this.filter==="transverse"?this.data.inventory_28_transverse_arches:this.filter==="pendentive"?this.data.inventory_28_pendentive_units:this.data.inventory_37_tierods;this.root.innerHTML=`
      <div class="dome-inv-head">
        <span>Kemerler, Pandantifler & Gergiler</span>
        <button class="btn-xs" data-ap-close>×</button>
      </div>
      <div class="dome-inv-body">
        ${this.renderPlanSvg(this.data)}
        <div class="dome-filter-bar">
          <button class="dome-filter-pill ${this.filter==="arcade"?"active":""}" data-ap-filter="arcade">Revak Kemeri (24)</button>
          <button class="dome-filter-pill ${this.filter==="transverse"?"active":""}" data-ap-filter="transverse">Enine Kemer (28)</button>
          <button class="dome-filter-pill ${this.filter==="pendentive"?"active":""}" data-ap-filter="pendentive">Pandantif (28)</button>
          <button class="dome-filter-pill ${this.filter==="tierod"?"active":""}" data-ap-filter="tierod">Metal Gergi (37)</button>
        </div>
        <div class="dome-table-wrap">
          <table class="dome-inv-table">
            <thead><tr><th>Eleman</th><th>Kanat / Konum</th><th>Bağlantı</th></tr></thead>
            <tbody>
              ${e.map(t=>`
                <tr class="${this.selectedPubId===t.pub_id?"selected":""}" data-ap-id="${this.esc(t.pub_id)}">
                  <td><strong>${this.esc(t.element_name)}</strong></td>
                  <td>${this.esc(t.wing_tr||t.group_label_tr||"—")}</td>
                  <td style="font-size:9.5px;color:var(--text-secondary);">${this.esc(t.parent_dome||t.linked_arch_pub_id||t.linked_columns.slice(0,2).join(", ")||"—")}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,this.root.querySelector("[data-ap-close]")?.addEventListener("click",()=>this.cb.onClosePanel()),this.root.querySelectorAll("[data-ap-filter]").forEach(t=>{t.addEventListener("click",()=>{this.filter=t.dataset.apFilter,this.render()})}),this.root.querySelectorAll("[data-ap-id]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.apId;n&&this.cb.onSelectElement(n)})})}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}const Vd=[{id:"point",label:"Nokta (Yerel X,Y,Z)",hint:"1 nokta seçin"},{id:"distance3d",label:"3B Mesafe",hint:"2 nokta seçin"},{id:"distanceH",label:"Yatay Mesafe",hint:"2 nokta seçin"},{id:"elevation",label:"Yükseklik / Kot (ΔZ)",hint:"2 nokta seçin"},{id:"polyline",label:"Çoklu Uzunluk",hint:"Nokta ekleyin, Enter/Çift Tık ile bitirin"},{id:"area",label:"Alan & Çevre",hint:"En az 3 nokta, Enter/Çift Tık ile bitirin"},{id:"angle",label:"Açı (3 Nokta)",hint:"3 nokta seçin (2. nokta köşe)"}];class rM{root;cb;open=!1;activeMode=null;snapEnabled=!0;excludeOverlays=!0;draftCount=0;records=[];hoverSnap=null;constructor(e,t){this.cb=t,this.root=document.createElement("div"),this.root.className="meas-panel hidden",this.root.dataset.measPanel="true",e.appendChild(this.root),this.render()}setOpen(e){this.open=e,this.root.classList.toggle("hidden",!e),e&&this.render()}isOpen(){return this.open}syncState(e){this.activeMode=e.mode,this.snapEnabled=e.snapEnabled,this.excludeOverlays=e.excludeOverlays,this.draftCount=e.draftCount,this.records=e.records,this.render()}setHoverSnap(e){if(e===this.hoverSnap)return;this.hoverSnap=e;const t=this.root.querySelector("[data-meas-snap-live]");t&&(t.textContent=e?`Yakalama: ${ws(e)}`:"Yakalama: Bekleniyor")}render(){const e=Vd.find(s=>s.id===this.activeMode),t=this.activeMode==="polyline"&&this.draftCount>=2||this.activeMode==="area"&&this.draftCount>=3,n=Vd.map(s=>`
      <button
        class="meas-mode-btn ${this.activeMode===s.id?"active":""}"
        data-meas-mode="${s.id}"
        title="${s.hint}"
      >${s.label}</button>
    `).join(""),i=this.records.length===0?`<div class="meas-empty">Henüz kayıtlı ölçüm yok. Bir araç seçip 3B model yüzeyine dokunun/tıklayın (Sanal Gezi'de <span class="mono">E</span> tuşu).</div>`:this.records.slice().reverse().map(s=>{const a=Array.from(new Set(s.points.map(c=>c.elementName).filter(Boolean))),o=Array.from(new Set(s.points.map(c=>ws(c.snapKind)))).join("/");return`
                <div class="meas-rec" data-meas-id="${s.id}">
                  <div class="meas-rec-top">
                    <span class="meas-rec-title"><strong>${s.id}</strong> • ${this.esc(s.formattedSummary)}</span>
                    <button class="meas-del-btn" data-meas-del="${s.id}" title="Ölçümü sil">×</button>
                  </div>
                  <div class="meas-rec-meta">
                    <span>${this.esc(s.labelTr)}</span>
                    <span class="mono">${o}</span>
                  </div>
                  <div class="meas-rec-detail">${this.esc(s.detailsText)}</div>
                  ${a.length>0?`<div class="meas-rec-guid mono">Eleman: ${this.esc(a.join(", "))}</div>`:""}
                </div>
              `}).join("");this.root.innerHTML=`
      <div class="meas-head">
        <span>3B Model Ölçüm Araçları (Yaklaşık)</span>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="count-pill" data-meas-count>${this.records.length}</span>
          <button class="btn-xs" data-meas-close title="Paneli Kapat">×</button>
        </div>
      </div>

      <div class="meas-body">
        <div class="meas-mode-grid">
          ${n}
          <button class="meas-mode-btn ${this.activeMode===null?"active-off":""}" data-meas-mode="off">Ölçümü Durdur</button>
        </div>

        ${e?`<div class="meas-active-bar">
                <div>
                  <strong>${e.label}</strong>: ${e.hint}
                  ${this.draftCount>0?` <span class="mono">(${this.draftCount} nokta)</span>`:""}
                </div>
                <div style="display:flex;gap:5px;margin-top:4px;align-items:center;justify-content:space-between;">
                  <span class="mono" style="font-size:10px;color:var(--accent-primary);" data-meas-snap-live>
                    Yakalama: ${this.hoverSnap?ws(this.hoverSnap):"Bekleniyor"}
                  </span>
                  <div style="display:flex;gap:4px;">
                    ${t?'<button class="btn-xs primary" data-meas-finish>Ölçümü Bitir</button>':""}
                    ${this.draftCount>0?'<button class="btn-xs" data-meas-undo>Geri Al</button>':""}
                  </div>
                </div>
              </div>`:""}

        <div class="meas-toggles">
          <label class="meas-chk">
            <input type="checkbox" data-meas-snap ${this.snapEnabled?"checked":""} />
            <span>Köşe / Kenar Yakalama (Snap)</span>
          </label>
          <label class="meas-chk">
            <input type="checkbox" data-meas-excl-ov ${this.excludeOverlays?"checked":""} />
            <span>Dekoratif katmanları hariç tut</span>
          </label>
        </div>

        <div class="meas-actions">
          <button class="btn-xs" data-meas-undo ${this.records.length===0&&this.draftCount===0?"disabled":""}>Geri Al</button>
          <button class="btn-xs" data-meas-clear ${this.records.length===0&&this.draftCount===0?"disabled":""}>Tümünü Temizle</button>
        </div>

        <div class="meas-list" data-meas-list>${i}</div>

        <div class="meas-disclaimer">
          <div style="margin-bottom:4px;"><strong>Koordinat Sistemi:</strong> ${this.esc(Wu)}</div>
          <div><strong>Uyarı:</strong> ${this.esc(ju)}</div>
        </div>
      </div>
    `,this.root.querySelector("[data-meas-close]")?.addEventListener("click",()=>this.cb.onClosePanel()),this.root.querySelectorAll("[data-meas-mode]").forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.measMode;this.cb.onSelectMode(a==="off"?null:a)})}),this.root.querySelector("[data-meas-finish]")?.addEventListener("click",()=>this.cb.onFinishDraft()),this.root.querySelectorAll("[data-meas-undo]").forEach(s=>s.addEventListener("click",()=>this.cb.onUndo())),this.root.querySelector("[data-meas-clear]")?.addEventListener("click",()=>this.cb.onClearAll()),this.root.querySelectorAll("[data-meas-del]").forEach(s=>{s.addEventListener("click",()=>this.cb.onDelete(s.dataset.measDel))}),this.root.querySelector("[data-meas-snap]")?.addEventListener("change",s=>{this.cb.onToggleSnap(s.target.checked)}),this.root.querySelector("[data-meas-excl-ov]")?.addEventListener("change",s=>{this.cb.onToggleExcludeOverlays(s.target.checked)})}getActiveModeLabel(){return this.activeMode?Xu(this.activeMode):"Pasif"}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}async function aM(){const r=document.getElementById("app");if(!r)return;const e=window.innerWidth<=960;r.innerHTML=`
    <div class="hbim-shell">
      <header class="hbim-header">
        <div class="hbim-brand">
          <div class="hbim-emblem" aria-hidden="true">❖</div>
          <div class="hbim-title-wrap">
            <h1 class="hbim-title">${J("appTitle")}</h1>
            <div class="hbim-subtitle">
              <span>${J("appSubtitle")}</span>
              <span class="hbim-tag">${J("institutionTag")}</span>
            </div>
          </div>
        </div>
        <div class="hbim-header-controls">
          <div class="mode-switch" role="group" aria-label="Gezinme Modu">
            <button class="mode-btn active" data-hdr-nav="orbit">${J("navModeOrbit")}</button>
            <button class="mode-btn" data-hdr-nav="walk">${J("navModeWalk")}</button>
          </div>
          <button class="hdr-btn" data-toggle="domes" title="28 Kubbe Envanteri">Kubbeler (28)</button>
          <button class="hdr-btn" data-toggle="archpend" title="Kemer, Pandantif ve Gergi Envanteri">Kemer/Pandantif</button>
          <button class="hdr-btn" data-toggle="measure" title="Yaklaşık 3B Model Ölçüm Araçları">Ölçüm</button>
          <button class="hdr-btn ${e?"":"active"}" data-toggle="left">${J("toggleLeftPanel")}</button>
          <button class="hdr-btn ${e?"":"active"}" data-toggle="right">${J("toggleRightPanel")}</button>
          <button class="hdr-btn" data-action="reset-cam">${J("resetView")}</button>
          <button class="hdr-btn hdr-fs" data-action="fullscreen">${J("fullscreen")}</button>
        </div>
      </header>

      <div class="visitor-purpose-bar" data-visitor-purpose>
        Bilgilendirme: Bu platform tarihî görselleştirme, mimari sorgulama ve bilgilendirme amaçlıdır; sunulan ölçüler modelden alınan yaklaşık değerler olup hassas mühendislik ölçümü yerine geçmez.
      </div>

      <main class="hbim-workspace">
        <aside class="hbim-panel hbim-panel-left ${e?"collapsed":""}" data-panel="left"></aside>

        <section class="hbim-viewport" data-viewport>
          <div class="hbim-canvas-host" data-canvas-host></div>
          <div class="isolation-banner hidden" data-iso-banner>
            <span data-iso-text>İzolasyon modu etkin</span>
            <button class="btn-xs heritage" data-iso-exit>${J("actionExitIsolate")}</button>
          </div>
          <div class="fpv-toast hidden" data-fpv-toast></div>
          <div class="fpv-crosshair hidden" data-fpv-crosshair>
            <div class="fpv-reticle"></div>
            <div class="fpv-hover-pill hidden" data-fpv-hover></div>
          </div>

          <div class="touch-dpad hidden" data-touch-dpad aria-label="Dokunmatik Yürüyüş Kontrolleri">
            <button class="dpad-btn dpad-up" data-dpad="fwd" aria-label="İleri">▲</button>
            <button class="dpad-btn dpad-left" data-dpad="left" aria-label="Sola">◀</button>
            <button class="dpad-btn dpad-pick" data-dpad="pick" title="Hedefi Seç">Seç</button>
            <button class="dpad-btn dpad-right" data-dpad="right" aria-label="Sağa">▶</button>
            <button class="dpad-btn dpad-down" data-dpad="back" aria-label="Geri">▼</button>
          </div>

          <div class="fpv-hud hidden" data-fpv-hud>
            <div class="fpv-hud-keys">
              <span class="desktop-only-hint"><span class="fpv-kbd">WASD</span> / Yön Yürü • <span class="fpv-kbd">Tıkla</span> <span data-fpv-lock-state>Fare Kilidi</span> • <span class="fpv-kbd">E</span> Seç</span>
              <span class="mobile-only-hint">Sol tuşlarla yürüyün • Ekranda sürükleyerek bakın • Dokunarak seçin</span>
              <span class="mono" style="color:#d6b78d;" data-fpv-elev>Avlu Zemin Seviyesi</span>
            </div>
            <div class="fpv-hud-actions">
              <button class="btn-xs" data-fpv-reset>${J("walkReturnStart")}</button>
              <button class="btn-xs heritage" data-fpv-exit>${J("walkExitToOrbit")}</button>
            </div>
          </div>

          <div class="loading-overlay" data-loading-overlay>
            <div class="loading-card">
              <h2>${J("loadingTitle")}</h2>
              <div class="loading-phase" data-load-phase>${J("loadingSemantic")}</div>
              <div class="progress-track"><div class="progress-fill" data-load-bar></div></div>
              <div class="loading-pct" data-load-pct>0%</div>
              <div class="loading-error" data-load-err style="display:none;"></div>
            </div>
          </div>
        </section>

        <aside class="hbim-panel hbim-panel-right ${e?"collapsed":""}" data-panel="right"></aside>
      </main>

      <footer class="hbim-statusbar" data-statusbar></footer>
    </div>
  `;const t=r.querySelector('[data-panel="left"]'),n=r.querySelector('[data-panel="right"]'),i=r.querySelector("[data-viewport]"),s=r.querySelector("[data-canvas-host]"),a=r.querySelector("[data-statusbar]"),o=r.querySelector("[data-loading-overlay]"),c=r.querySelector("[data-load-phase]"),l=r.querySelector("[data-load-bar]"),h=r.querySelector("[data-load-pct]"),d=r.querySelector("[data-load-err]"),u=r.querySelector("[data-iso-banner]"),f=r.querySelector("[data-iso-text]"),g=r.querySelector("[data-fpv-crosshair]"),y=r.querySelector("[data-fpv-hover]"),m=r.querySelector("[data-fpv-hud]"),p=r.querySelector("[data-fpv-lock-state]"),v=r.querySelector("[data-fpv-elev]"),_=r.querySelector("[data-fpv-toast]"),b=r.querySelector("[data-touch-dpad]"),S=r.querySelector('[data-toggle="left"]'),E=r.querySelector('[data-toggle="right"]');let T=0;const R=()=>window.innerWidth<=960,M=(N,ne)=>{const xe=N==="left"?t:n,Oe=N==="left"?S:E;if(xe.classList.toggle("collapsed",!ne),Oe.classList.toggle("active",ne),ne&&R()){const k=N==="left"?n:t,qt=N==="left"?E:S;k.classList.add("collapsed"),qt.classList.remove("active")}setTimeout(()=>L?.handleResize(),220)},x=N=>{_.textContent=N,_.classList.remove("hidden"),window.clearTimeout(T),T=window.setTimeout(()=>_.classList.add("hidden"),2800)},C=new rf,I=new eM(a);let L;const F=new tM(i,(N,ne)=>{L?.safeTeleportToPlanPct(N,ne)});e&&F.setCollapsed(!0);let z,G,j,H,Q;const ae=(N,ne)=>{c.textContent=N,l.style.width=`${ne}%`,h.textContent=`${ne}%`},me=N=>{r.querySelectorAll("[data-hdr-nav]").forEach(xe=>{xe.classList.toggle("active",xe.dataset.hdrNav===N)});const ne=N==="walk";g.classList.toggle("hidden",!ne),m.classList.toggle("hidden",!ne),b.classList.toggle("hidden",!ne),I.updateNavMode(N)},Ae=(N,ne)=>{u.classList.toggle("hidden",!N),N&&ne&&(f.textContent=`İzole Edilen Eleman: ${ne}`)};L=new Jt(s,C,{onLoadProgress:(N,ne)=>{N==="glb"?ae(J("loadingGlb"),Math.round(12+ne*.82)):ae(J("loadingParsing"),96)},onSelectionChange:N=>{if(N?.kind==="physical"){z.setSelection(N.pubId,null),G.setSelection(N,L.isIsolated()),F.setSelectedPlanPos(L.getNodePlanPos(N.pubId));const ne=C.getDomeLinkedPhysicalById(N.pubId);j?.setSelectedId(ne?ne.parent_dome_id:N.pubId),H?.setSelectedId(N.pubId),R()&&M("right",!0)}else N?.kind==="subcomponent"||N?.kind==="domeSubcomponent"||N?.kind==="archPendentiveSubcomponent"?(z.setSelection(N.parentId,null),G.setSelection(N,L.isIsolated()),F.setSelectedPlanPos(L.getNodePlanPos(N.parentId)),j?.setSelectedId(N.kind==="domeSubcomponent"?N.parentId:null),H?.setSelectedId(N.kind==="archPendentiveSubcomponent"?N.parentId:null),R()&&M("right",!0)):N?.kind==="overlay"?(z.setSelection(null,N.name),G.setSelection(N,!1),F.setSelectedPlanPos(null),j?.setSelectedId(null),H?.setSelectedId(null),R()&&M("right",!0)):(z.setSelection(null,null),G.setSelection(null,L.isIsolated()),F.setSelectedPlanPos(null),j?.setSelectedId(null),H?.setSelectedId(null))},onCameraPlanUpdate:(N,ne,xe,Oe)=>F.updateCameraPlan(N,ne,xe,Oe),onCameraLocalUpdate:N=>I.updateCameraLocal(N),onCursorMoveLocal:N=>I.updateCursorLocal(N),onMeasurementStateChange:()=>{const N=L.getMeasurementEngine();Q?.syncState({mode:N.getMode(),snapEnabled:N.isSnapEnabled(),excludeOverlays:N.isExcludeOverlays(),draftCount:N.getDraftPointCount(),records:N.getRecords()}),I.updateMeasurementStatus(Q?.getActiveModeLabel()??"Pasif")},onMeasurementHoverSnap:N=>{Q?.setHoverSnap(N)},onTelemetry:N=>I.updateTelemetry(N),onOverlayStateChange:(N,ne)=>z?.setOverlaySummary(N,ne),onNavModeChange:N=>{me(N),z?.setNavMode(N),N==="walk"&&x(R()?"Sanal Gezi etkin: Sol tuşlarla yürüyün, ekranda sürükleyerek etrafa bakın.":"Sanal Gezi etkin: WASD/Yön ile yürüyün, fare kilidi için sahneye tıklayın.")},onPointerLockChange:N=>{p&&(p.textContent=N?"Fare Kilitli (ESC)":"Fare Kilidi")},onCrosshairHover:N=>{N?(y.textContent=`${N} • E: Seç`,y.classList.remove("hidden")):y.classList.add("hidden")},onToast:N=>x(N),onWalkStatus:N=>{const ne=N.lastCollision?` • Engel: ${N.lastCollision}`:"";v.textContent=`${N.floorName}${ne}`}});const Fe={fwd:0,back:0,left:0,right:0},Y=()=>{L.setVirtualWalkInput(Fe.fwd-Fe.back,Fe.right-Fe.left)};b.querySelectorAll("[data-dpad]").forEach(N=>{const ne=N.dataset.dpad;if(ne==="pick"){N.addEventListener("click",Oe=>{Oe.stopPropagation(),L.getMeasurementEngine().isActive()?L.placeMeasurementAtCrosshair():L.pickAtCenterCrosshair()});return}const xe=Oe=>{ne==="fwd"?Fe.fwd=Oe:ne==="back"?Fe.back=Oe:ne==="left"?Fe.left=Oe:ne==="right"&&(Fe.right=Oe),N.classList.toggle("pressed",Oe>0),Y()};N.addEventListener("pointerdown",Oe=>{Oe.preventDefault(),Oe.stopPropagation(),xe(1)}),N.addEventListener("pointerup",Oe=>{Oe.stopPropagation(),xe(0)}),N.addEventListener("pointerleave",()=>xe(0)),N.addEventListener("pointercancel",()=>xe(0))});const te=r.querySelector('[data-toggle="domes"]');j=new iM(i,{onSelectDome:N=>{L.getNavigationMode()==="walk"&&L.setNavigationMode("orbit"),L.focusDomeCloseUp(N,"outer",!0),R()&&(j.setOpen(!1),te.classList.remove("active"))},onClosePanel:()=>{j.setOpen(!1),te.classList.remove("active")}});const de=r.querySelector('[data-toggle="archpend"]');H=new sM(i,{onSelectElement:N=>{L.getNavigationMode()==="walk"&&L.setNavigationMode("orbit"),C.getPilotArchPendentiveById(N)?L.focusArchPendentiveCloseUp(N,!0):L.selectById(N,!0),R()&&(H.setOpen(!1),de.classList.remove("active"))},onClosePanel:()=>{H.setOpen(!1),de.classList.remove("active")}});const oe=r.querySelector('[data-toggle="measure"]');Q=new rM(i,{onSelectMode:N=>{L.setMeasurementMode(N),I.updateMeasurementStatus(Q.getActiveModeLabel())},onFinishDraft:()=>{const N=L.getMeasurementEngine().finishActiveMeasurement();N&&x(`Ölçüm kaydedildi: ${N.id} (${N.formattedSummary})`)},onUndo:()=>{L.getMeasurementEngine().undo()},onDelete:N=>{L.getMeasurementEngine().deleteRecord(N)},onClearAll:()=>{L.getMeasurementEngine().clearAll()},onToggleSnap:N=>{L.getMeasurementEngine().setSnapEnabled(N)},onToggleExcludeOverlays:N=>{L.getMeasurementEngine().setExcludeOverlays(N)},onClosePanel:()=>{Q.setOpen(!1),L.setMeasurementMode(null),oe.classList.remove("active"),I.updateMeasurementStatus("Pasif")}}),oe.addEventListener("click",()=>{const N=!Q.isOpen();N&&(j.isOpen()&&(j.setOpen(!1),te.classList.remove("active")),H.isOpen()&&(H.setOpen(!1),de.classList.remove("active"))),Q.setOpen(N),oe.classList.toggle("active",N),N||(L.setMeasurementMode(null),I.updateMeasurementStatus("Pasif"))}),te.addEventListener("click",()=>{const N=!j.isOpen();N&&(H.isOpen()&&(H.setOpen(!1),de.classList.remove("active")),Q.isOpen()&&(Q.setOpen(!1),L.setMeasurementMode(null),oe.classList.remove("active"),I.updateMeasurementStatus("Pasif"))),j.setOpen(N),te.classList.toggle("active",N)}),de.addEventListener("click",()=>{const N=!H.isOpen();N&&(j.isOpen()&&(j.setOpen(!1),te.classList.remove("active")),Q.isOpen()&&(Q.setOpen(!1),L.setMeasurementMode(null),oe.classList.remove("active"),I.updateMeasurementStatus("Pasif"))),H.setOpen(N),de.classList.toggle("active",N)}),z=new Z0(t,C,{onNavModeChange:N=>L.setNavigationMode(N),onTourStopSelect:N=>L.teleportToTourStop(N),onWalkResetStart:()=>{L.getNavigationMode()!=="walk"?L.setNavigationMode("walk","main_entrance"):L.resetWalkToStart()},onCameraPreset:N=>L.applyPreset(N),onCategoryToggle:(N,ne)=>{L.setCategoryVisibility(N,ne),Ae(!1)},onAllCategoriesToggle:N=>{L.setAllCategoriesVisibility(N),Ae(!1)},onOverlayToggle:(N,ne)=>{L.setOverlayVisibility(N,ne),Ae(!1)},onAllOverlaysToggle:N=>{L.setAllOverlaysVisibility(N),Ae(!1)},onSelectPhysical:(N,ne)=>L.selectById(N,ne),onSelectOverlay:(N,ne)=>L.selectOverlayByName(N,ne),onCloseMobile:()=>{R()&&M("left",!1)}}),G=new Q0(n,C,{onFocus:()=>L.focusSelected(),onToggleIsolate:()=>{const N=L.toggleIsolateSelected(),ne=L.getSelectedTarget(),xe=ne?.kind==="physical"?ne.record.name:ne?.kind==="subcomponent"||ne?.kind==="domeSubcomponent"||ne?.kind==="archPendentiveSubcomponent"?`${ne.parentRecord.name} › ${ne.subcomponent.name_tr}`:void 0;return Ae(N,xe),N},onClearSelection:()=>{L.exitIsolation(),Ae(!1),L.clearSelection()},onSelectSubcomponent:(N,ne=!1)=>L.selectSubcomponent(N,ne),onSelectParentColumn:(N=!1)=>L.selectParentOfSubcomponent(N),onJumpToColumn:N=>{if(N==="C08_Detailed"){L.applyPreset("detail_c08_pilot");const ne=C.getByName("C08_Detailed");ne&&L.selectById(ne.pub_id,!1)}else L.focusColumnCloseUp(N)},onSelectDomeSubcomponent:(N,ne=!1)=>L.selectDomeSubcomponent(N,ne),onSelectPhysicalById:(N,ne=!1)=>L.selectById(N,ne),onSelectOverlayByName:(N,ne=!1)=>L.selectOverlayByName(N,ne),onFocusDomeView:(N,ne,xe=!0)=>L.focusDomeCloseUp(N,ne,xe),onOpenDomeInventory:()=>{H.setOpen(!1),de.classList.remove("active"),j.setOpen(!0),te.classList.add("active")},onSelectArchPendentiveSubcomponent:(N,ne=!1)=>L.selectArchPendentiveSubcomponent(N,ne),onFocusArchPendentiveCloseUp:(N,ne=!0)=>L.focusArchPendentiveCloseUp(N,ne),onOpenArchPendentiveInventory:()=>{j.setOpen(!1),te.classList.remove("active"),H.setOpen(!0),de.classList.add("active")},onCloseMobile:()=>{R()&&M("right",!1)}}),r.querySelectorAll("[data-hdr-nav]").forEach(N=>{N.addEventListener("click",()=>L.setNavigationMode(N.dataset.hdrNav))}),r.querySelector("[data-fpv-reset]")?.addEventListener("click",()=>L.resetWalkToStart()),r.querySelector("[data-fpv-exit]")?.addEventListener("click",()=>L.setNavigationMode("orbit")),S.addEventListener("click",()=>M("left",t.classList.contains("collapsed"))),E.addEventListener("click",()=>M("right",n.classList.contains("collapsed"))),r.querySelector('[data-action="reset-cam"]')?.addEventListener("click",()=>{L.exitIsolation(),Ae(!1),L.applyPreset("diag_ne")});const Se=r.querySelector('[data-action="fullscreen"]');Se?.addEventListener("click",async()=>{document.fullscreenElement?await document.exitFullscreen().catch(()=>{}):await document.documentElement.requestFullscreen().catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{Se&&(Se.textContent=document.fullscreenElement?J("exitFullscreen"):J("fullscreen")),L.handleResize()}),r.querySelector("[data-iso-exit]")?.addEventListener("click",()=>{L.exitIsolation(),Ae(!1),G.setIsolated(!1)});const Le=async()=>{d.style.display="none";try{ae(J("loadingSemantic"),8);const N=await C.load("./data/visitor_index.json");await C.loadCourtyardColumnsHeritage("./data/visitor_columns.json");const ne=await C.loadCourtyardDomesHeritage("./data/visitor_domes.json");ne&&j.setData(ne);const xe=await C.loadCourtyardArchesPendentivesHeritage("./data/visitor_arches_pendentives.json");xe&&H.setData(xe),F.setPlanData(N.minimap_plan),z.initialize(),G.render(),ae(J("loadingGlb"),14);const Oe=await L.loadModel("./models/courtyard_visitor.glb");ae(`Hazır: ${Oe.physicalCount} Eleman + ${Oe.overlayCount} Süsleme`,100),setTimeout(()=>o.classList.add("hidden"),260)}catch(N){const ne=N instanceof Error?N.message:String(N);d.style.display="block",d.innerHTML=`
        <div><strong>${J("loadingFailed")}</strong></div>
        <div class="mono" style="margin:6px 0;">${ne}</div>
        <button class="btn-xs heritage" data-retry>${J("retryLoad")}</button>
      `,d.querySelector("[data-retry]")?.addEventListener("click",()=>void Le())}};await Le()}aM();
