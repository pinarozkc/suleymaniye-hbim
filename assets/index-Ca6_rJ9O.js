(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const au={appTitle:"Süleymaniye Camii Avlusu — İnteraktif 3B Kültürel Miras",appSubtitle:"Tarihî Mimari ve Dijital Miras Bilgilendirme Platformu",institutionTag:"İTÜ Geomatik Mühendisliği • Ziyaretçi Sürümü",navModeOrbit:"Model İnceleme",navModeWalk:"Sanal Gezi",walkReturnStart:"Başlangıca Dön",walkExitToOrbit:"Model İncelemeye Dön",walkEnterPointerLock:"Fare Kilidiyle Bakış",walkGuideTitle:"Sanal Gezi Kontrolleri",walkTourStopsTitle:"Hazır Avlu Gezi Noktaları (7)",walkTourStopsHint:"Hazır avlu sanal gezi noktaları",walkTeleportHint:"Güvenli ışınlanma için plana tıkla",badgeActiveStage:"Aktif",modeHistorical:"Tarihî Görselleştirme",modeScientific:"Yalnızca Yapı Elemanları",modeHistoricalDesc:"Tarihî dokular ve açılıp kapatılabilir dekoratif süsleme katmanları",modeScientificDesc:"Dekoratif süsleme katmanları gizlenerek yalnızca ana yapı elemanları görüntülenir",fullscreen:"Tam Ekran",exitFullscreen:"Tam Ekrandan Çık",toggleLeftPanel:"Sol Panel",toggleRightPanel:"Bilgi Paneli",resetView:"Görünümü Sıfırla",tabLayers:"Katmanlar",tabTree:"Eleman Ağacı",tabOverlays:"Dekoratif (59)",searchPlaceholder:"Eleman adı, kanat veya malzeme ara...",searchResultsCount:"eleman eşleşti",searchNoResults:"Arama ölçütüne uyan mimari eleman bulunamadı.",filterAllClasses:"Tüm Mimari Sınıflar",sectionVisualizationMode:"Görselleştirme ve Bilimsel Şeffaflık Modu",sectionCameraPresets:"Hazır Mimari Kamera Konumları",sectionArchitecturalCategories:"Mimari Eleman Kategorileri (332)",sectionOverlayMaster:"Tarihî Dekorasyon Katmanı (59 Düğüm)",showAllCategories:"Tümünü Aç",hideAllCategories:"Tümünü Gizle",overlaysMasterLabel:"Tüm Dekoratif Overlay Düğümleri",overlaysMasterHint:"İznik çinileri, kitabeler, şadırvan yıldız şebekeleri, kornişler ve şemse madalyonları",overlaysAllOn:"59/59 Aç",overlaysAllOff:"0/59 Kapat",cat_columns:"Devşirme Sütunlar",cat_domes:"Revak Kubbeleri",cat_transitions:"Pandantif ve Geçişler",cat_arches:"Almaşık Kemerler",cat_spandrels:"Kemer Alınlıkları",cat_walls:"Avlu ve Cephe Duvarları",cat_windows:"Pencereler ve Parmaklıklar",cat_doors:"Kapılar",cat_portals:"Taçkapı ve Giriş Blokları",cat_floors:"Zemin, Revak ve Geçişler",cat_roofs:"Revak Çatıları",cat_finials:"Kubbe Alemleri",cat_tierods:"Gergi Demirleri",cat_fountain:"Merkez Şadırvan",cat_other:"Diğer Elemanlar",camGroupOverview:"Genel",camGroupFacades:"Dört Cephe",camGroupEyelevel:"İnsan Göz Hizası",camGroupDetails:"Mimari Detay",cam_top:"Kuşbakışı Plan",cam_diag_ne:"KD Diyagonal",cam_diag_sw:"GB Diyagonal",cam_facade_north:"Kuzey (Son Cemaat)",cam_facade_south:"Güney (Dış Giriş / Porfir)",cam_facade_west:"Batı Revak Cephesi",cam_facade_east:"Doğu Revak Cephesi",cam_eye_porphyry:"Porfir Sütunlardan Avlu Aksı",cam_eye_portico:"KB Revak Koridoru",cam_detail_mainportal:"Ana Taçkapı (Son Cemaat)",cam_detail_fountain:"Merkez Şadırvan",cam_detail_dome05:"Dome_05 Kalem İşi Kubbe",cam_detail_c08_pilot:"C08 Sütunu (Yakın Plan)",inspectorTitle:"Mimari ve Tarihî Bilgi Paneli",inspectorEmptyTitle:"Mimari Eleman Seçilmedi",inspectorEmptyBody:"3B sahne üzerinden herhangi bir sütun, kubbe, kemer, pandantif, şadırvan veya süsleme katmanına tıklayarak tarihî, mimari ve malzeme bilgilerini inceleyebilirsiniz.",inspectorTypePhysical:"Mimari Yapı Elemanı",inspectorTypeOverlay:"Tarihî Süsleme Katmanı",actionFocus:"Odaklan",actionIsolate:"İzole Et",actionExitIsolate:"İzolasyonu Kaldır",actionClearSelection:"Seçimi Temizle",fieldIfcClass:"Mimari Sınıf",fieldCategory:"Mimari Kategori",fieldWing:"Avlu Bölgesi",fieldEvidenceCategory:"Kanıt Kategorisi",fieldMaterials:"Atanan PBR Malzeme",fieldMaterialNote:"Malzeme / Gözlem Notu",sectionAttributionAndEvidence:"Kaynakça, Lisans ve Kanıt Sınıflandırması",sectionUnverifiedOmissions:"Doğrulanmadığı İçin Hariç Tutulan Öğeler",noAttributions:"Bu eleman için kayıtlı fotoğraf kaynakçası bulunmamaktadır.",openWikimediaSource:"Wikimedia Commons Kaynağını Aç",evMeasured:"Mimari Model",evDerived:"Tarihî / Mimari Katman",evPhotoReferenced:"Fotoğraf Referanslı Görünüm",evInterpretive:"Yorumlayıcı Rekonstrüksiyon",evUnverified:"Doğrulanmamış",minimapTitle:"Avlu Planı ve Kamera Yönü",minimapNorthNote:"Son Cemaat (Kuzey-Doğu Aksı)",loadingTitle:"Süleymaniye Camii Avlusu 3B Görselleştirmesi Yükleniyor",loadingSemantic:"Mimari ve tarihî miras verileri yükleniyor...",loadingGlb:"Optimize edilmiş 3B avlu modeli (17,7 MB) aktarılıyor...",loadingParsing:"3B sahne, dokular ve sanal gezi hazırlanıyor...",loadingFailed:"Model yüklenirken bir hata oluştu.",retryLoad:"Yeniden Dene"},sh={tr:au};let rh="tr";function Q(s,e){return sh[rh][s]}function ra(s){const e=`cat_${s}`;return sh[rh][e]??s}function pr(s){const e=s.toLowerCase();return e.includes("derived")?Q("evDerived"):e.includes("measured")?Q("evMeasured"):e.includes("photo")?Q("evPhotoReferenced"):e.includes("interpretive")?Q("evInterpretive"):e.includes("unverified")?Q("evUnverified"):s}class ou{index=null;columnsHeritage=null;columnById=new Map;subById=new Map;domesHeritage=null;domeInvById=new Map;pilotDomeById=new Map;domeSubById=new Map;linkedDomePhysById=new Map;archesPendentivesHeritage=null;pilotArchPendById=new Map;archPendSubById=new Map;tierodHeritageById=new Map;byPubId=new Map;overlayByName=new Map;byCategory=new Map;uniqueClasses=[];async load(e="./data/visitor_index.json"){const t=await fetch(e);if(!t.ok)throw new Error(`Ziyaretçi veri indeksi yüklenemedi (HTTP ${t.status})`);const n=await t.json();this.index=n,this.byPubId.clear(),this.overlayByName.clear(),this.byCategory.clear();const i=new Set;for(const r of n.elements){this.byPubId.set(r.pub_id,r),i.add(r.ifc_class);const a=this.byCategory.get(r.category)??[];a.push(r),this.byCategory.set(r.category,a)}this.uniqueClasses=Array.from(i).sort();for(const r of n.overlays)this.overlayByName.set(r.name,r);return n}async loadCourtyardColumnsHeritage(e="./data/visitor_columns.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.columnsHeritage=n,this.columnById.clear(),this.subById.clear();for(const i of Object.values(n.columns_by_id)){this.columnById.set(i.pub_id,i);for(const r of i.subcomponents)this.subById.set(r.semantic_id,r)}return n}catch{return null}}getColumnsHeritage(){return this.columnsHeritage}getColumnHeritageById(e){return this.columnById.get(e)}getColumnSubcomponentById(e){return this.subById.get(e)}async loadCourtyardDomesHeritage(e="./data/visitor_domes.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.domesHeritage=n,this.domeInvById.clear(),this.pilotDomeById.clear(),this.domeSubById.clear(),this.linkedDomePhysById.clear();for(const i of n.inventory_28_domes)this.domeInvById.set(i.pub_id,i);for(const i of Object.values(n.pilot_domes_by_id)){this.pilotDomeById.set(i.pub_id,i);for(const r of i.subcomponents)this.domeSubById.set(r.semantic_id,r)}for(const i of Object.values(n.linked_physical_by_id))this.linkedDomePhysById.set(i.pub_id,i);return n}catch{return null}}getDomesHeritage(){return this.domesHeritage}getDomeInventoryById(e){return this.domeInvById.get(e)}getPilotDomeById(e){return this.pilotDomeById.get(e)}getDomeSubcomponentById(e){return this.domeSubById.get(e)}getDomeLinkedPhysicalById(e){return this.linkedDomePhysById.get(e)}async loadCourtyardArchesPendentivesHeritage(e="./data/visitor_arches_pendentives.json"){try{const t=await fetch(e);if(!t.ok)return null;const n=await t.json();this.archesPendentivesHeritage=n,this.pilotArchPendById.clear(),this.archPendSubById.clear(),this.tierodHeritageById.clear();for(const i of Object.values(n.elements_by_id)){this.pilotArchPendById.set(i.pub_id,i);for(const r of i.subcomponents)this.archPendSubById.set(r.semantic_id,r)}for(const i of Object.values(n.tierods_by_id))this.tierodHeritageById.set(i.pub_id,i);return n}catch{return null}}getArchesPendentivesHeritage(){return this.archesPendentivesHeritage}getPilotArchPendentiveById(e){return this.pilotArchPendById.get(e)}getArchPendentiveSubcomponentById(e){return this.archPendSubById.get(e)}getTieRodHeritageById(e){return this.tierodHeritageById.get(e)}getIndex(){return this.index}getById(e){return this.byPubId.get(e)}getByName(e){return this.byPubId.get(e)}getOverlay(e){return this.overlayByName.get(e)}getAllElements(){return this.index?.elements??[]}getAllOverlays(){return this.index?.overlays??[]}getUniqueClasses(){return this.uniqueClasses}getElementsByCategory(e){return this.byCategory.get(e)??[]}getCategoryMap(){return this.byCategory}searchElements(e,t=""){const n=e.trim().toLowerCase();return this.getAllElements().filter(r=>t&&r.ifc_class!==t?!1:n?r.name.toLowerCase().includes(n)||r.wing.toLowerCase().includes(n)||r.ifc_class.toLowerCase().includes(n)||r.material_note.toLowerCase().includes(n):!0)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lr="172",ms={ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cu=0,cl=1,lu=2,ah=1,oh=2,Vn=3,En=0,Bt=1,Ut=2,fi=0,gs=1,ll=2,dl=3,hl=4,du=5,Li=100,hu=101,uu=102,fu=103,pu=104,mu=200,gu=201,bu=202,_u=203,Eo=204,Ao=205,vu=206,yu=207,xu=208,Mu=209,Su=210,Tu=211,Eu=212,Au=213,wu=214,wo=0,Ro=1,Po=2,ys=3,Co=4,Io=5,Lo=6,Do=7,ch=0,Ru=1,Pu=2,pi=0,Cu=1,Iu=2,Lu=3,lh=4,Du=5,ku=6,Nu=7,ul="attached",Uu="detached",dh=300,xs=301,Ms=302,ko=303,No=304,ya=306,Ss=1e3,li=1001,pa=1002,Wt=1003,hh=1004,Js=1005,en=1006,aa=1007,jn=1008,Kn=1009,uh=1010,fh=1011,sr=1012,wc=1013,Ni=1014,Sn=1015,dr=1016,Rc=1017,Pc=1018,Ts=1020,ph=35902,mh=1021,gh=1022,ln=1023,bh=1024,_h=1025,bs=1026,Es=1027,Cc=1028,Ic=1029,vh=1030,Lc=1031,Dc=1033,oa=33776,ca=33777,la=33778,da=33779,Uo=35840,Fo=35841,Bo=35842,Oo=35843,zo=36196,Ho=37492,Go=37496,Vo=37808,Wo=37809,$o=37810,jo=37811,Xo=37812,qo=37813,Ko=37814,Yo=37815,Zo=37816,Jo=37817,Qo=37818,ec=37819,tc=37820,nc=37821,ha=36492,ic=36494,sc=36495,yh=36283,rc=36284,ac=36285,oc=36286,rr=2300,ar=2301,Pa=2302,fl=2400,pl=2401,ml=2402,Fu=2500,Bu=0,xh=1,cc=2,Ou=3200,zu=3201,Mh=0,Hu=1,oi="",At="srgb",$t="srgb-linear",ma="linear",rt="srgb",Oi=7680,gl=519,Gu=512,Vu=513,Wu=514,Sh=515,$u=516,ju=517,Xu=518,qu=519,lc=35044,bl="300 es",Xn=2e3,ga=2001;class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const er=Math.PI/180,As=180/Math.PI;function Tn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[s&255]+Dt[s>>8&255]+Dt[s>>16&255]+Dt[s>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Oe(s,e,t){return Math.max(e,Math.min(t,s))}function kc(s,e){return(s%e+e)%e}function Ku(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Yu(s,e,t){return s!==e?(t-s)/(e-s):0}function tr(s,e,t){return(1-t)*s+t*e}function Zu(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))}function Ju(s,e=1){return e-Math.abs(kc(s,e*2)-e)}function Qu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ef(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function tf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function nf(s,e){return s+Math.random()*(e-s)}function sf(s){return s*(.5-Math.random())}function rf(s){s!==void 0&&(_l=s);let e=_l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function af(s){return s*er}function of(s){return s*As}function cf(s){return(s&s-1)===0&&s!==0}function lf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function df(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hf(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*d,c*h,c*u,o*l);break;case"YZY":s.set(c*u,o*d,c*h,o*l);break;case"ZXZ":s.set(c*h,c*u,o*d,o*l);break;case"XZX":s.set(o*d,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*d,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ci={DEG2RAD:er,RAD2DEG:As,generateUUID:Tn,clamp:Oe,euclideanModulo:kc,mapLinear:Ku,inverseLerp:Yu,lerp:tr,damp:Zu,pingpong:Ju,smoothstep:Qu,smootherstep:ef,randInt:tf,randFloat:nf,randFloatSpread:sf,seededRandom:rf,degToRad:af,radToDeg:of,isPowerOfTwo:cf,ceilPowerOfTwo:lf,floorPowerOfTwo:df,setQuaternionFromProperEuler:hf,normalize:tt,denormalize:Mn};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,r,a,o,c,l){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],y=i[4],b=i[7],S=i[2],A=i[5],T=i[8];return r[0]=a*_+o*v+c*S,r[3]=a*m+o*y+c*A,r[6]=a*p+o*b+c*T,r[1]=l*_+d*v+h*S,r[4]=l*m+d*y+h*A,r[7]=l*p+d*b+h*T,r[2]=u*_+f*v+g*S,r[5]=u*m+f*y+g*A,r[8]=u*p+f*b+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,g=t*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*l-d*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(d*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new Ue;function Th(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function uf(){const s=or("canvas");return s.style.display="block",s}const vl={};function hs(s){s in vl||(vl[s]=!0,console.warn(s))}function ff(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function pf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const yl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){const s={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$t]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:yl,fromXYZ:xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:yl,fromXYZ:xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),s}const Xe=gf();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zi;class bf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zi===void 0&&(zi=or("canvas")),zi.width=e.width,zi.height=e.height;const n=zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _f=0;class Eh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ia(i[a].image)):r.push(Ia(i[a]))}else r=Ia(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ia(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vf=0;class Pt extends Fi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=li,i=li,r=en,a=jn,o=ln,c=Kn,l=Pt.DEFAULT_ANISOTROPY,d=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Tn(),this.name="",this.source=new Eh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=dh;Pt.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,b=(f+1)/2,S=(p+1)/2,A=(d+u)/4,T=(h+_)/4,P=(g+m)/4;return y>b&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=T/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=P/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=P/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(u-d)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yf extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Eh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends yf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ah extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xf extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],d=n[i+2],h=n[i+3];const u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==u||l!==f||d!==g){let m=1-o;const p=c*u+l*f+d*g+h*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const S=Math.sqrt(y),A=Math.atan2(S,p*v);m=Math.sin(m*A)/S,o=Math.sin(o*A)/S}const b=o*v;if(c=c*m+u*b,l=l*m+f*b,d=d*m+g*b,h=h*m+_*b,m===1-o){const S=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=S,l*=S,d*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*h+c*f-l*u,e[t+1]=c*g+d*u+l*h-o*f,e[t+2]=l*g+d*f+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),h=o(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+i*l-r*c,this._y=i*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-i*o,this._w=a*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),d=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=i+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return La.copy(this).projectOnVector(e),this.sub(La)}reflect(e){return this.sub(La.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new C,Ml=new Ln;class Ve{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),gr.subVectors(this.max,Fs),Hi.subVectors(e.a,Fs),Gi.subVectors(e.b,Fs),Vi.subVectors(e.c,Fs),Jn.subVectors(Gi,Hi),Qn.subVectors(Vi,Gi),yi.subVectors(Hi,Vi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-yi.z,yi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,yi.z,0,-yi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-yi.y,yi.x,0];return!Da(t,Hi,Gi,Vi,gr)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,Hi,Gi,Vi,gr))?!1:(br.crossVectors(Jn,Qn),t=[br.x,br.y,br.z],Da(t,Hi,Gi,Vi,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fn=[new C,new C,new C,new C,new C,new C,new C,new C],gn=new C,mr=new Ve,Hi=new C,Gi=new C,Vi=new C,Jn=new C,Qn=new C,yi=new C,Fs=new C,gr=new C,br=new C,xi=new C;function Da(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){xi.fromArray(s,r);const o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),d=n.dot(xi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Mf=new Ve,Bs=new C,ka=new C;class Dn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(ka)),this.expandByPoint(Bs.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new C,Na=new C,_r=new C,ei=new C,Ua=new C,vr=new C,Fa=new C;class bi{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Na.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Na);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=ei.dot(this.direction),c=-ei.dot(_r),l=ei.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*c-o,u=a*o-c,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Na).addScaledVector(_r,u),f}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,i,r){Ua.subVectors(t,e),vr.subVectors(n,e),Fa.crossVectors(Ua,vr);let a=this.direction.dot(Fa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);const c=o*this.direction.dot(vr.crossVectors(ei,vr));if(c<0)return null;const l=o*this.direction.dot(Ua.cross(ei));if(l<0||c+l>a)return null;const d=-o*ei.dot(Fa);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(e,t,n,i,r,a,o,c,l,d,h,u,f,g,_,m){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,d,h,u,f,g,_,m)}set(e,t,n,i,r,a,o,c,l,d,h,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,g=o*d,_=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,_=l*h;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,_=l*h;t[0]=u-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,f=a*h,g=o*d,_=o*h;t[0]=c*d,t[4]=g*l-f,t[8]=u*l+_,t[1]=c*h,t[5]=_*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=_-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+_,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sf,e,Tf)}lookAt(e,t,n){const i=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),ti.crossVectors(n,Zt),ti.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),ti.crossVectors(n,Zt)),ti.normalize(),yr.crossVectors(Zt,ti),i[0]=ti.x,i[4]=yr.x,i[8]=Zt.x,i[1]=ti.y,i[5]=yr.y,i[9]=Zt.y,i[2]=ti.z,i[6]=yr.z,i[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],b=n[11],S=n[15],A=i[0],T=i[4],P=i[8],M=i[12],x=i[1],R=i[5],D=i[9],I=i[13],k=i[2],z=i[6],G=i[10],j=i[14],H=i[3],ne=i[7],re=i[11],oe=i[15];return r[0]=a*A+o*x+c*k+l*H,r[4]=a*T+o*R+c*z+l*ne,r[8]=a*P+o*D+c*G+l*re,r[12]=a*M+o*I+c*j+l*oe,r[1]=d*A+h*x+u*k+f*H,r[5]=d*T+h*R+u*z+f*ne,r[9]=d*P+h*D+u*G+f*re,r[13]=d*M+h*I+u*j+f*oe,r[2]=g*A+_*x+m*k+p*H,r[6]=g*T+_*R+m*z+p*ne,r[10]=g*P+_*D+m*G+p*re,r[14]=g*M+_*I+m*j+p*oe,r[3]=v*A+y*x+b*k+S*H,r[7]=v*T+y*R+b*z+S*ne,r[11]=v*P+y*D+b*G+S*re,r[15]=v*M+y*I+b*j+S*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*o*u+n*l*u+i*o*f-n*c*f)+_*(+t*c*f-t*l*u+r*a*u-i*a*f+i*l*d-r*c*d)+m*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*d-n*l*d)+p*(-i*o*d-t*c*h+t*o*u+i*a*h-n*a*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=h*m*l-_*u*l+_*c*f-o*m*f-h*c*p+o*u*p,y=g*u*l-d*m*l-g*c*f+a*m*f+d*c*p-a*u*p,b=d*_*l-g*h*l+g*o*f-a*_*f-d*o*p+a*h*p,S=g*h*c-d*_*c-g*o*u+a*_*u+d*o*m-a*h*m,A=t*v+n*y+i*b+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=v*T,e[1]=(_*u*r-h*m*r-_*i*f+n*m*f+h*i*p-n*u*p)*T,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*T,e[3]=(h*c*r-o*u*r-h*i*l+n*u*l+o*i*f-n*c*f)*T,e[4]=y*T,e[5]=(d*m*r-g*u*r+g*i*f-t*m*f-d*i*p+t*u*p)*T,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*T,e[7]=(a*u*r-d*c*r+d*i*l-t*u*l-a*i*f+t*c*f)*T,e[8]=b*T,e[9]=(g*h*r-d*_*r-g*n*f+t*_*f+d*n*p-t*h*p)*T,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*T,e[11]=(d*o*r-a*h*r-d*n*l+t*h*l+a*n*f-t*o*f)*T,e[12]=S*T,e[13]=(d*_*i-g*h*i+g*n*u-t*_*u-d*n*m+t*h*m)*T,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*T,e[15]=(a*h*i-d*o*i+d*n*c-t*h*c-a*n*u+t*o*u)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*a,0,l*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,g=r*h,_=a*d,m=a*h,p=o*h,v=c*l,y=c*d,b=c*h,S=n.x,A=n.y,T=n.z;return i[0]=(1-(_+p))*S,i[1]=(f+b)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(f-b)*A,i[5]=(1-(u+p))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(g+y)*T,i[9]=(m-v)*T,i[10]=(1-(u+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Wi.set(i[0],i[1],i[2]).length();const a=Wi.set(i[4],i[5],i[6]).length(),o=Wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);const l=1/r,d=1/a,h=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Xn){const c=this.elements,l=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i);let f,g;if(o===Xn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ga)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Xn){const c=this.elements,l=1/(t-e),d=1/(n-i),h=1/(a-r),u=(t+e)*l,f=(n+i)*d;let g,_;if(o===Xn)g=(a+r)*h,_=-2*h;else if(o===ga)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Wi=new C,bn=new Pe,Sf=new C(0,0,0),Tf=new C(1,1,1),ti=new C,yr=new C,Zt=new C,Sl=new Pe,Tl=new Ln;class un{constructor(e=0,t=0,n=0,i=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ef=0;const El=new C,$i=new Ln,On=new Pe,xr=new C,Os=new C,Af=new C,wf=new Ln,Al=new C(1,0,0),wl=new C(0,1,0),Rl=new C(0,0,1),Pl={type:"added"},Rf={type:"removed"},ji={type:"childadded",child:null},Ba={type:"childremoved",child:null};class dt extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new C,t=new un,n=new Ln,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ue}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Al,e)}rotateY(e){return this.rotateOnAxis(wl,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return El.copy(e).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Al,e)}translateY(e){return this.translateOnAxis(wl,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Os,xr,this.up):On.lookAt(xr,Os,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(On),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}dt.DEFAULT_UP=new C(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new C,zn=new C,Oa=new C,Hn=new C,Xi=new C,qi=new C,Cl=new C,za=new C,Ha=new C,Ga=new C,Va=new Ze,Wa=new Ze,$a=new Ze;class It{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_n.subVectors(i,t),zn.subVectors(n,t),Oa.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(zn),c=_n.dot(Oa),l=zn.dot(zn),d=zn.dot(Oa),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,g=(a*d-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Va.setScalar(0),Wa.setScalar(0),$a.setScalar(0),Va.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),zn.subVectors(e,t),_n.cross(zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return It.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return It.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return It.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return It.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return It.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Xi.subVectors(i,n),qi.subVectors(r,n),za.subVectors(e,n);const c=Xi.dot(za),l=qi.dot(za);if(c<=0&&l<=0)return t.copy(n);Ha.subVectors(e,i);const d=Xi.dot(Ha),h=qi.dot(Ha);if(d>=0&&h<=d)return t.copy(i);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Xi,a);Ga.subVectors(e,r);const f=Xi.dot(Ga),g=qi.dot(Ga);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(qi,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Cl.subVectors(r,i),o=(h-d)/(h-d+(f-g)),t.copy(i).addScaledVector(Cl,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function ja(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Xe.workingColorSpace){if(e=kc(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ja(a,r,e+1/3),this.g=ja(a,r,e),this.b=ja(a,r,e-1/3)}return Xe.toWorkingColorSpace(this,i),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Xe.fromWorkingColorSpace(kt.copy(this),e),Math.round(Oe(kt.r*255,0,255))*65536+Math.round(Oe(kt.g*255,0,255))*256+Math.round(Oe(kt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(kt.copy(this),t);const n=kt.r,i=kt.g,r=kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=At){Xe.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,i=kt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(Mr);const n=tr(ni.h,Mr.h,t),i=tr(ni.s,Mr.s,t),r=tr(ni.l,Mr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Re;Re.NAMES=wh;let Pf=0;class In extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=gs,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=Ao,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ao&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class di extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new C,Sr=new Me;class mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}}class Rh extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ph extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class hn extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Cf=0;const an=new Pe,Xa=new dt,Ki=new C,Jt=new Ve,zs=new Ve,Et=new C;class Ot extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Th(e)?Ph:Rh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hn(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Jt.min,zs.min),Jt.expandByPoint(Et),Et.addVectors(Jt.max,zs.max),Jt.expandByPoint(Et)):(Jt.expandByPoint(zs.min),Jt.expandByPoint(zs.max))}Jt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Et.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(e,l),Et.add(Ki)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new C,c[P]=new C;const l=new C,d=new C,h=new C,u=new Me,f=new Me,g=new Me,_=new C,m=new C;function p(P,M,x){l.fromBufferAttribute(n,P),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(R),o[P].add(_),o[M].add(_),o[x].add(_),c[P].add(m),c[M].add(m),c[x].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,M=v.length;P<M;++P){const x=v[P],R=x.start,D=x.count;for(let I=R,k=R+D;I<k;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new C,b=new C,S=new C,A=new C;function T(P){S.fromBufferAttribute(i,P),A.copy(S);const M=o[P];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(A,M);const R=b.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,M=v.length;P<M;++P){const x=v[P],R=x.start,D=x.count;for(let I=R,k=R+D;I<k;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,d=new C,h=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new mt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(i[c]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const d=i[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new Pe,Mi=new bi,Tr=new Dn,Ll=new C,Er=new C,Ar=new C,wr=new C,qa=new C,Rr=new C,Dl=new C,Pr=new C;class nt extends dt{constructor(e=new Ot,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(qa.fromBufferAttribute(h,e),a?Rr.addScaledVector(qa,d):Rr.addScaledVector(qa.sub(t),d))}t.add(Rr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(Tr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Tr,Ll)===null||Mi.origin.distanceToSquared(Ll)>(e.far-e.near)**2))&&(Il.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(Il),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,S=y;b<S;b+=3){const A=o.getX(b),T=o.getX(b+1),P=o.getX(b+2);i=Cr(this,p,e,n,l,d,h,A,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);i=Cr(this,a,e,n,l,d,h,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,S=y;b<S;b+=3){const A=b,T=b+1,P=b+2;i=Cr(this,p,e,n,l,d,h,A,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,b=m+2;i=Cr(this,a,e,n,l,d,h,v,y,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function If(s,e,t,n,i,r,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===En,o),c===null)return null;Pr.copy(o),Pr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Pr);return l<t.near||l>t.far?null:{distance:l,point:Pr.clone(),object:s}}function Cr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Er),s.getVertexPosition(c,Ar),s.getVertexPosition(l,wr);const d=If(s,e,t,n,Er,Ar,wr,Dl);if(d){const h=new C;It.getBarycoord(Dl,Er,Ar,wr,h),i&&(d.uv=It.getInterpolatedAttribute(i,o,c,l,h,new Me)),r&&(d.uv1=It.getInterpolatedAttribute(r,o,c,l,h,new Me)),a&&(d.normal=It.getInterpolatedAttribute(a,o,c,l,h,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new C,materialIndex:0};It.getNormal(Er,Ar,wr,u.normal),d.face=u,d.barycoord=h}return d}class Is extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new hn(l,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(h,2));function g(_,m,p,v,y,b,S,A,T,P,M){const x=b/T,R=S/P,D=b/2,I=S/2,k=A/2,z=T+1,G=P+1;let j=0,H=0;const ne=new C;for(let re=0;re<G;re++){const oe=re*R-I;for(let Ee=0;Ee<z;Ee++){const Ge=Ee*x-D;ne[_]=Ge*v,ne[m]=oe*y,ne[p]=k,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=A>0?1:-1,d.push(ne.x,ne.y,ne.z),h.push(Ee/T),h.push(1-re/P),j+=1}}for(let re=0;re<P;re++)for(let oe=0;oe<T;oe++){const Ee=u+oe+z*re,Ge=u+oe+z*(re+1),q=u+(oe+1)+z*(re+1),te=u+(oe+1)+z*re;c.push(Ee,Ge,te),c.push(Ge,q,te),H+=6}o.addGroup(f,H,M),f+=H,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ws(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){const e={};for(let t=0;t<s.length;t++){const n=ws(s[t]);for(const i in n)e[i]=n[i]}return e}function Lf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ch(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}const Df={clone:ws,merge:Gt};var kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ih extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new C,kl=new Me,Nl=new Me;class Vt extends Ih{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Nl),t.subVectors(Nl,kl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yi=-90,Zi=1;class Uf extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Vt(Yi,Zi,e,t);i.layers=this.layers,this.add(i);const r=new Vt(Yi,Zi,e,t);r.layers=this.layers,this.add(r);const a=new Vt(Yi,Zi,e,t);a.layers=this.layers,this.add(a);const o=new Vt(Yi,Zi,e,t);o.layers=this.layers,this.add(o);const c=new Vt(Yi,Zi,e,t);c.layers=this.layers,this.add(c);const l=new Vt(Yi,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lh extends Pt{constructor(e,t,n,i,r,a,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:xs,super(e,t,n,i,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ff extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Is(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:fi});r.uniforms.tEquirect.value=t;const a=new nt(i,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=en),new Uf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Uc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new Uc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dh extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new C;class Fc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ul=new C,Fl=new Ze,Bl=new Ze,Of=new C,Ol=new Pe,Ir=new C,Ka=new Dn,zl=new Pe,Ya=new bi;class zf extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ul,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ir),this.boundingBox.expandByPoint(Ir)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ir),this.boundingSphere.expandByPoint(Ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(i),e.ray.intersectsSphere(Ka)!==!1&&(zl.copy(i).invert(),Ya.copy(e.ray).applyMatrix4(zl),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Fl.fromBufferAttribute(i.attributes.skinIndex,e),Bl.fromBufferAttribute(i.attributes.skinWeight,e),Ul.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Bl.getComponent(r);if(a!==0){const o=Fl.getComponent(r);Ol.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Of.copy(Ul).applyMatrix4(Ol),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class kh extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Nh extends Pt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=Wt,d=Wt,h,u){super(null,a,o,c,l,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hl=new Pe,Hf=new Pe;class Bc{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Hf;Hl.multiplyMatrices(o,t[r]),Hl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Bc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Nh(t,e,e,ln,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new kh),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class dc extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ji=new Pe,Gl=new Pe,Lr=[],Vl=new Ve,Gf=new Pe,Hs=new nt,Gs=new Dn;class Vf extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Vl.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Gs.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ji),Gl.multiplyMatrices(n,Ji),Hs.matrixWorld=Gl,Hs.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const c=Lr[a];c.instanceId=r,c.object=this,t.push(c)}Lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nh(new Float32Array(i*this.count),i,this.count,Cc,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Za=new C,Wf=new C,$f=new Ue;class Pn{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Za.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Za),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$f.getNormalMatrix(e),i=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Dn,Dr=new C;class Oc{constructor(e=new Pn,t=new Pn,n=new Pn,i=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],d=i[5],h=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],y=i[14],b=i[15];if(n[0].setComponents(c-r,u-l,m-f,b-p).normalize(),n[1].setComponents(c+r,u+l,m+f,b+p).normalize(),n[2].setComponents(c+a,u+d,m+g,b+v).normalize(),n[3].setComponents(c-a,u-d,m-g,b-v).normalize(),n[4].setComponents(c-o,u-h,m-_,b-y).normalize(),t===Xn)n[5].setComponents(c+o,u+h,m+_,b+y).normalize();else if(t===ga)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Dr.x=i.normal.x>0?e.max.x:e.min.x,Dr.y=i.normal.y>0?e.max.y:e.min.y,Dr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zc extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ba=new C,_a=new C,Wl=new Pe,Vs=new bi,kr=new Dn,Ja=new C,$l=new C;class Hc extends dt{constructor(e=new Ot,t=new zc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ba.fromBufferAttribute(t,i-1),_a.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ba.distanceTo(_a);e.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;Wl.copy(i).invert(),Vs.copy(e.ray).applyMatrix4(Wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=d.getX(_),v=d.getX(_+1),y=Nr(this,e,Vs,c,p,v);y&&t.push(y)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(f),p=Nr(this,e,Vs,c,_,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const p=Nr(this,e,Vs,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Nr(this,e,Vs,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nr(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(ba.fromBufferAttribute(a,i),_a.fromBufferAttribute(a,r),t.distanceSqToSegment(ba,_a,Ja,$l)>n)return;Ja.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ja);if(!(c<e.near||c>e.far))return{distance:c,point:$l.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const jl=new C,Xl=new C;class Uh extends Hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)jl.fromBufferAttribute(t,i),Xl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jl.distanceTo(Xl);e.setAttribute("lineDistance",new hn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jf extends Hc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fh extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ql=new Pe,hc=new bi,Ur=new Dn,Fr=new C;class Xf extends dt{constructor(e=new Ot,t=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;ql.copy(i).invert(),hc.copy(e.ray).applyMatrix4(ql);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,_=f;g<_;g++){const m=l.getX(g);Fr.fromBufferAttribute(h,m),Kl(Fr,m,c,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Fr.fromBufferAttribute(h,g),Kl(Fr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kl(s,e,t,n,i,r,a){const o=hc.distanceSqToPoint(s);if(o<t){const c=new C;hc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ki extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Bh extends Pt{constructor(e,t,n,i,r,a,o,c,l,d=bs){if(d!==bs&&d!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===bs&&(n=Ni),n===void 0&&d===Es&&(n=Ts),super(null,i,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Wt,this.minFilter=c!==void 0?c:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class xa extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,h=e/o,u=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const v=p*u-a;for(let y=0;y<l;y++){const b=y*h-r;g.push(b,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const y=v+l*p,b=v+l*(p+1),S=v+1+l*(p+1),A=v+1+l*p;f.push(y,b,A),f.push(b,S,A)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.width,e.height,e.widthSegments,e.heightSegments)}}class gi extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kn extends gi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qf extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kf extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Br(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Yf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zf(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Oh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class hr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Jf extends hr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pl:r=e,o=2*t-n;break;case ml:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pl:a=e,c=2*n-t;break;case ml:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let S=0;S!==o;++S)r[S]=p*a[d+S]+v*a[l+S]+y*a[c+S]+b*a[h+S];return r}}class Qf extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}}class ep extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Nn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Yf(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pa,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=ar;class Ls extends Nn{constructor(e,t,n){super(e,t,n)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=rr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class zh extends Nn{}zh.prototype.ValueTypeName="color";class Rs extends Nn{}Rs.prototype.ValueTypeName="number";class tp extends hr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ps extends Nn{InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}}Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Ds extends Nn{constructor(e,t,n){super(e,t,n)}}Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=rr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends Nn{}Cs.prototype.ValueTypeName="vector";class np{constructor(e="",t=-1,n=[],i=Fu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(sp(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=Zf(c);c=Yl(c,1,d),l=Yl(l,1,d),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Rs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,_){if(f.length!==0){const m=[],p=[];Oh(f,m,p,g),m.length!==0&&_.push(new h(u,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==u[g].morphTargets.length;++v){const y=u[g];m.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Rs(".morphTargetInfluence["+_+"]",m,p))}c=f.length*a}else{const f=".bones["+t[h].name+"]";n(Cs,f+".position",u,"pos",i),n(Ps,f+".quaternion",u,"rot",i),n(Cs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ip(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rs;case"vector":case"vector2":case"vector3":case"vector4":return Cs;case"color":return zh;case"quaternion":return Ps;case"bool":case"boolean":return Ls;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ip(s.type);if(s.times===void 0){const t=[],n=[];Oh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const hi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class rp{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const ap=new rp;class ks{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gn={};class op extends Error{constructor(e,t){super(e),this.response=t}}class Hh extends ks{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=hi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gn[e]!==void 0){Gn[e].push({onLoad:t,onProgress:n,onError:i});return}Gn[e]=[],Gn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Gn[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:y,value:b})=>{if(y)p.close();else{_+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,T=d.length;A<T;A++){const P=d[A];P.onProgress&&P.onProgress(S)}p.enqueue(b),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new op(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{hi.add(e,l);const d=Gn[e];delete Gn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Gn[e];if(d===void 0)throw this.manager.itemError(e),l;delete Gn[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class cp extends ks{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=hi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=or("img");function c(){d(),hi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){d(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class lp extends ks{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,a=new cp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ma extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dp extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qa=new Pe,Zl=new C,Jl=new C;class Gc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oc,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zl),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hp extends Gc{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=As*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class up extends Ma{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new hp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ql=new Pe,Ws=new C,eo=new C;class fp extends Gc{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),eo.copy(n.position),eo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eo),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}}class Gh extends Ma{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Vc extends Ih{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pp extends Gc{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uc extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new pp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class mp extends ks{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=hi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),hi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(e,c),r.manager.itemStart(e)}}class gp extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Wc="\\[\\]\\.:\\/",bp=new RegExp("["+Wc+"]","g"),$c="[^"+Wc+"]",_p="[^"+Wc.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",$c),yp=/(WCOD+)?/.source.replace("WCOD",_p),xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),Mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),Sp=new RegExp("^"+vp+yp+xp+Mp+"$"),Tp=["material","materials","bones","map"];class Ep{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(e){const t=Sp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=Ep;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const ed=new Pe;class Ap{constructor(e,t,n=0,i=1/0){this.ray=new bi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Nc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)fc(e[i],this,n,t);return n.sort(td),n}}function td(s,e){return s.distance-e.distance}function fc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)fc(r[a],e,t,!0)}}class nd{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Oe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const id=new C,Or=new C;class Yn{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){id.subVectors(e,this.start),Or.subVectors(this.end,this.start);const n=Or.dot(Or);let r=Or.dot(id)/n;return t&&(r=Oe(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class Sa extends Uh{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ot;r.setIndex(new mt(n,1)),r.setAttribute("position",new hn(i,3)),super(r,new zc({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class wp extends Fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function sd(s,e,t,n){const i=Rp(n);switch(t){case mh:return s*e;case bh:return s*e;case _h:return s*e*2;case Cc:return s*e/i.components*i.byteLength;case Ic:return s*e/i.components*i.byteLength;case vh:return s*e*2/i.components*i.byteLength;case Lc:return s*e*2/i.components*i.byteLength;case gh:return s*e*3/i.components*i.byteLength;case ln:return s*e*4/i.components*i.byteLength;case Dc:return s*e*4/i.components*i.byteLength;case oa:case ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case la:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Oo:return Math.max(s,16)*Math.max(e,8)/4;case Uo:case Bo:return Math.max(s,8)*Math.max(e,8)/2;case zo:case Ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ha:case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yh:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ac:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(s){switch(s){case Kn:case uh:return{byteLength:1,components:1};case sr:case fh:case dr:return{byteLength:2,components:1};case Rc:case Pc:return{byteLength:2,components:4};case Ni:case wc:case Sn:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Pp(s){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];s.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Rm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jm=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Kg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,tb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,cb=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Cp,alphahash_pars_fragment:Ip,alphamap_fragment:Lp,alphamap_pars_fragment:Dp,alphatest_fragment:kp,alphatest_pars_fragment:Np,aomap_fragment:Up,aomap_pars_fragment:Fp,batching_pars_vertex:Bp,batching_vertex:Op,begin_vertex:zp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Kp,color_pars_fragment:Yp,color_pars_vertex:Zp,color_vertex:Jp,common:Qp,cube_uv_reflection_fragment:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:cm,envmap_common_pars_fragment:lm,envmap_pars_fragment:dm,envmap_pars_vertex:hm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:xm,lights_toon_fragment:Sm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Am,lights_physical_fragment:wm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Cm,lights_fragment_end:Im,logdepthbuf_fragment:Lm,logdepthbuf_pars_fragment:Dm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Nm,map_fragment:Um,map_pars_fragment:Fm,map_particle_fragment:Bm,map_particle_pars_fragment:Om,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Vm,morphnormal_vertex:Wm,morphtarget_pars_vertex:$m,morphtarget_vertex:jm,normal_fragment_begin:Xm,normal_fragment_maps:qm,normal_pars_fragment:Km,normal_pars_vertex:Ym,normal_vertex:Zm,normalmap_pars_fragment:Jm,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:tg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:cg,roughnessmap_fragment:lg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:bg,skinnormal_vertex:_g,specularmap_fragment:vg,specularmap_pars_fragment:yg,tonemapping_fragment:xg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:Ag,uv_vertex:wg,worldpos_vertex:Rg,background_vert:Pg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:kg,depth_vert:Ng,depth_frag:Ug,distanceRGBA_vert:Fg,distanceRGBA_frag:Bg,equirect_vert:Og,equirect_frag:zg,linedashed_vert:Hg,linedashed_frag:Gg,meshbasic_vert:Vg,meshbasic_frag:Wg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Kg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:Qg,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:sb,shadow_vert:rb,shadow_frag:ab,sprite_vert:ob,sprite_frag:cb},ce={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Cn={basic:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Gt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Gt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Gt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Re(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Gt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Gt([ce.points,ce.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Gt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Gt([ce.common,ce.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Gt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Gt([ce.sprite,ce.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Gt([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Gt([ce.lights,ce.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Cn.physical={uniforms:Gt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const zr={r:0,b:0,g:0},Ti=new un,lb=new Pe;function db(s,e,t,n,i,r,a){const o=new Re(0);let c=r===!0?0:1,l,d,h=null,u=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function _(y){let b=!1;const S=g(y);S===null?p(o,c):S&&S.isColor&&(p(S,1),b=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===ya)?(d===void 0&&(d=new nt(new Is(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:ws(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),Ti.copy(b.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(lb.makeRotationFromEuler(Ti)),d.material.toneMapped=Xe.getTransfer(S.colorSpace)!==rt,(h!==S||u!==S.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=S,u=S.version,f=s.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new nt(new xa(2,2),new mi({name:"BackgroundMaterial",uniforms:ws(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(S.colorSpace)!==rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(zr,Ch(s)),n.buffers.color.setClear(zr.r,zr.g,zr.b,b,a)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:m,dispose:v}}function hb(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(x,R,D,I,k){let z=!1;const G=h(I,D,R);r!==G&&(r=G,l(r.object)),z=f(x,I,D,k),z&&g(x,I,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(x,R,D,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function d(x){return s.deleteVertexArray(x)}function h(x,R,D){const I=D.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let z=k[R.id];z===void 0&&(z={},k[R.id]=z);let G=z[I];return G===void 0&&(G=u(c()),z[I]=G),G}function u(x){const R=[],D=[],I=[];for(let k=0;k<t;k++)R[k]=0,D[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:x,attributes:{},index:null}}function f(x,R,D,I){const k=r.attributes,z=R.attributes;let G=0;const j=D.getAttributes();for(const H in j)if(j[H].location>=0){const re=k[H];let oe=z[H];if(oe===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),re===void 0||re.attribute!==oe||oe&&re.data!==oe.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function g(x,R,D,I){const k={},z=R.attributes;let G=0;const j=D.getAttributes();for(const H in j)if(j[H].location>=0){let re=z[H];re===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));const oe={};oe.attribute=re,re&&re.data&&(oe.data=re.data),k[H]=oe,G++}r.attributes=k,r.attributesNum=G,r.index=I}function _(){const x=r.newAttributes;for(let R=0,D=x.length;R<D;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const D=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;D[x]=1,I[x]===0&&(s.enableVertexAttribArray(x),I[x]=1),k[x]!==R&&(s.vertexAttribDivisor(x,R),k[x]=R)}function v(){const x=r.newAttributes,R=r.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==x[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function y(x,R,D,I,k,z,G){G===!0?s.vertexAttribIPointer(x,R,D,k,z):s.vertexAttribPointer(x,R,D,I,k,z)}function b(x,R,D,I){_();const k=I.attributes,z=D.getAttributes(),G=R.defaultAttributeValues;for(const j in z){const H=z[j];if(H.location>=0){let ne=k[j];if(ne===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),ne!==void 0){const re=ne.normalized,oe=ne.itemSize,Ee=e.get(ne);if(Ee===void 0)continue;const Ge=Ee.buffer,q=Ee.type,te=Ee.bytesPerElement,pe=q===s.INT||q===s.UNSIGNED_INT||ne.gpuType===wc;if(ne.isInterleavedBufferAttribute){const ae=ne.data,U=ae.stride,K=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)p(H.location+ye,ae.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let ye=0;ye<H.locationSize;ye++)y(H.location+ye,oe/H.locationSize,q,re,U*te,(K+oe/H.locationSize*ye)*te,pe)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)p(H.location+ae,ne.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<H.locationSize;ae++)m(H.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Ge);for(let ae=0;ae<H.locationSize;ae++)y(H.location+ae,oe/H.locationSize,q,re,oe*te,oe/H.locationSize*ae*te,pe)}}else if(G!==void 0){const re=G[j];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(H.location,re);break;case 3:s.vertexAttrib3fv(H.location,re);break;case 4:s.vertexAttrib4fv(H.location,re);break;default:s.vertexAttrib1fv(H.location,re)}}}}v()}function S(){P();for(const x in n){const R=n[x];for(const D in R){const I=R[D];for(const k in I)d(I[k].object),delete I[k];delete R[D]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const D in R){const I=R[D];for(const k in I)d(I[k].object),delete I[k];delete R[D]}delete n[x.id]}function T(x){for(const R in n){const D=n[R];if(D[x.id]===void 0)continue;const I=D[x.id];for(const k in I)d(I[k].object),delete I[k];delete D[x.id]}}function P(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function ub(s,e,t){let n;function i(l){n=l}function r(l,d){s.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,h){h!==0&&(s.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function fb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==ln&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Kn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Sn&&!P)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:S,maxSamples:A}}function pb(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Pn,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):l();else{const v=r?0:n,y=v*4;let b=p.clippingState||null;c.value=b,b=d(g,u,y,f);for(let S=0;S!==y;++S)b[S]=t[S];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==_;++y,b+=4)a.copy(h[y]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mb(s){let e=new WeakMap;function t(a,o){return o===ko?a.mapping=xs:o===No&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ko||o===No)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ff(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const fs=4,rd=[.125,.215,.35,.446,.526,.582],Di=20,to=new Vc,ad=new Re;let no=null,io=0,so=0,ro=!1;const Ii=(1+Math.sqrt(5))/2,Qi=1/Ii,od=[new C(-Ii,Qi,0),new C(Ii,Qi,0),new C(-Qi,0,Ii),new C(Qi,0,Ii),new C(0,Ii,-Qi),new C(0,Ii,Qi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class pc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:dr,format:ln,colorSpace:$t,depthBuffer:!1},i=cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gb(r)),this._blurMaterial=bb(r,e,t)}return i}_compileMaterial(e){const t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,to)}_sceneToCubeUV(e,t,n,i){const o=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(ad),d.toneMapping=pi,d.autoClear=!1;const f=new di({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new nt(new Is,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(ad),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;Hr(i,v*y,p>2?y:0,y,y),d.setRenderTarget(i),_&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===xs||e.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Hr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,to)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=od[(i-r-1)%od.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new nt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Di;m>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);const p=[];let v=0;for(let T=0;T<Di;++T){const P=T/_,M=Math.exp(-P*P/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const b=this._sizeLods[i],S=3*b*(i>y-fs?i-y+fs:0),A=4*(this._cubeSize-b);Hr(t,S,A,3*b,2*b),c.setRenderTarget(t),c.render(h,to)}}function gb(s){const e=[],t=[],n=[];let i=s;const r=s-fs+1+rd.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-fs?c=rd[a-s+fs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,P=A>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];v.set(M,_*g*A),y.set(u,m*g*A);const x=[A,A,A,A,A,A];b.set(x,p*g*A)}const S=new Ot;S.setAttribute("position",new mt(v,_)),S.setAttribute("uv",new mt(y,m)),S.setAttribute("faceIndex",new mt(b,p)),e.push(S),i>fs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cd(s,e,t){const n=new Ui(s,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bb(s,e,t){const n=new Float32Array(Di),i=new C(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ld(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dd(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function _b(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ko||c===No,d=c===xs||c===Ms;if(l||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new pc(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&i(f)?(t===null&&(t=new pc(s)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yb(s,e,t,n){const i={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,b=v.length;y<b;y+=3){const S=v[y+0],A=v[y+1],T=v[y+2];u.push(S,A,A,T,T,S)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,b=v.length/3-1;y<b;y+=3){const S=y+0,A=y+1,T=y+2;u.push(S,A,A,T,T,S)}}else return;const m=new(Th(u)?Ph:Rh)(u,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function xb(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(u,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Mb(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sb(s,e,t){const n=new WeakMap,i=new Ze;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let S=o.attributes.position.count*b,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*A*4*h),P=new Ah(T,S,A,h);P.type=Sn,P.needsUpdate=!0;const M=b*4;for(let R=0;R<h;R++){const D=p[R],I=v[R],k=y[R],z=S*A*4*R;for(let G=0;G<D.count;G++){const j=G*M;g===!0&&(i.fromBufferAttribute(D,G),T[z+j+0]=i.x,T[z+j+1]=i.y,T[z+j+2]=i.z,T[z+j+3]=0),_===!0&&(i.fromBufferAttribute(I,G),T[z+j+4]=i.x,T[z+j+5]=i.y,T[z+j+6]=i.z,T[z+j+7]=0),m===!0&&(i.fromBufferAttribute(k,G),T[z+j+8]=i.x,T[z+j+9]=i.y,T[z+j+10]=i.z,T[z+j+11]=k.itemSize===4?i.w:1)}}u={count:h,texture:P,size:new Me(S,A)},n.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Tb(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const Wh=new Pt,hd=new Bh(1,1),$h=new Ah,jh=new xf,Xh=new Lh,ud=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ns(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ta(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Eb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ab(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Tt(t,e)}}function wb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Tt(t,e)}}function Rb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Tt(t,e)}}function Pb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;gd.set(n),s.uniformMatrix2fv(this.addr,!1,gd),Tt(t,n)}}function Cb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;md.set(n),s.uniformMatrix3fv(this.addr,!1,md),Tt(t,n)}}function Ib(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,n))return;pd.set(n),s.uniformMatrix4fv(this.addr,!1,pd),Tt(t,n)}}function Lb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Db(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Tt(t,e)}}function kb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Tt(t,e)}}function Nb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Tt(t,e)}}function Ub(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Fb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Tt(t,e)}}function Bb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Tt(t,e)}}function Ob(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Tt(t,e)}}function zb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hd.compareFunction=Sh,r=hd):r=Wh,t.setTexture2D(e||r,i)}function Hb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jh,i)}function Gb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Xh,i)}function Vb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||$h,i)}function Wb(s){switch(s){case 5126:return Eb;case 35664:return Ab;case 35665:return wb;case 35666:return Rb;case 35674:return Pb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return kb;case 35669:case 35673:return Nb;case 5125:return Ub;case 36294:return Fb;case 36295:return Bb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Vb}}function $b(s,e){s.uniform1fv(this.addr,e)}function jb(s,e){const t=Ns(e,this.size,2);s.uniform2fv(this.addr,t)}function Xb(s,e){const t=Ns(e,this.size,3);s.uniform3fv(this.addr,t)}function qb(s,e){const t=Ns(e,this.size,4);s.uniform4fv(this.addr,t)}function Kb(s,e){const t=Ns(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Yb(s,e){const t=Ns(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Zb(s,e){const t=Ns(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Jb(s,e){s.uniform1iv(this.addr,e)}function Qb(s,e){s.uniform2iv(this.addr,e)}function e_(s,e){s.uniform3iv(this.addr,e)}function t_(s,e){s.uniform4iv(this.addr,e)}function n_(s,e){s.uniform1uiv(this.addr,e)}function i_(s,e){s.uniform2uiv(this.addr,e)}function s_(s,e){s.uniform3uiv(this.addr,e)}function r_(s,e){s.uniform4uiv(this.addr,e)}function a_(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Wh,r[a])}function o_(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jh,r[a])}function c_(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Xh,r[a])}function l_(s,e,t){const n=this.cache,i=e.length,r=Ta(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||$h,r[a])}function d_(s){switch(s){case 5126:return $b;case 35664:return jb;case 35665:return Xb;case 35666:return qb;case 35674:return Kb;case 35675:return Yb;case 35676:return Zb;case 5124:case 35670:return Jb;case 35667:case 35671:return Qb;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}class h_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wb(t.type)}}class u_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}}class f_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const ao=/(\w+)(\])?(\[|\.)?/g;function bd(s,e){s.seq.push(e),s.map[e.id]=e}function p_(s,e,t){const n=s.name,i=n.length;for(ao.lastIndex=0;;){const r=ao.exec(n),a=ao.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){bd(t,l===void 0?new h_(o,s,e):new u_(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new f_(o),bd(t,h)),t=h}}}class ua{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);p_(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function _d(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const m_=37297;let g_=0;function b_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vd=new Ue;function __(s){Xe._getMatrix(vd,Xe.workingColorSpace,s);const e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(s)){case ma:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+b_(s.getShaderSource(e),a)}else return i}function v_(s,e){const t=__(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y_(s,e){let t;switch(e){case Cu:t="Linear";break;case Iu:t="Reinhard";break;case Lu:t="Cineon";break;case lh:t="ACESFilmic";break;case ku:t="AgX";break;case Nu:t="Neutral";break;case Du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gr=new C;function x_(){Xe.getLuminanceCoefficients(Gr);const s=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function S_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qs(s){return s!==""}function xd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(s){return s.replace(E_,w_)}const A_=new Map;function w_(s,e){let t=Be[e];if(t===void 0){const n=A_.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}const R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(s){return s.replace(R_,P_)}function P_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Td(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function C_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function I_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xs:case Ms:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function D_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case Ru:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function k_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function N_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=C_(t),l=I_(t),d=L_(t),h=D_(t),u=k_(t),f=M_(t),g=S_(r),_=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Be.tonemapping_pars_fragment:"",t.toneMapping!==pi?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=mc(a),a=xd(a,t),a=Md(a,t),o=mc(o),o=xd(o,t),o=Md(o,t),a=Sd(a),o=Sd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,b=v+p+o,S=_d(i,i.VERTEX_SHADER,y),A=_d(i,i.FRAGMENT_SHADER,b);i.attachShader(_,S),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),I=i.getShaderInfoLog(S).trim(),k=i.getShaderInfoLog(A).trim();let z=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,A);else{const j=yd(i,S,"vertex"),H=yd(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+j+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||k==="")&&(G=!1);G&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(S),i.deleteShader(A),P=new ua(i,_),M=T_(i,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,m_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}let U_=0;class F_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new B_(e),t.set(e,n)),n}}class B_{constructor(e){this.id=U_++,this.code=e,this.usedTimes=0}}function O_(s,e,t,n,i,r,a){const o=new Nc,c=new F_,l=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,R,D,I){const k=D.fog,z=I.geometry,G=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),H=j&&j.mapping===ya?j.image.height:null,ne=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,oe=re!==void 0?re.length:0;let Ee=0;z.morphAttributes.position!==void 0&&(Ee=1),z.morphAttributes.normal!==void 0&&(Ee=2),z.morphAttributes.color!==void 0&&(Ee=3);let Ge,q,te,pe;if(ne){const et=Cn[ne];Ge=et.vertexShader,q=et.fragmentShader}else Ge=M.vertexShader,q=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),pe=c.getFragmentShaderID(M);const ae=s.getRenderTarget(),U=s.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Ie=!!M.map,ze=!!M.matcap,ht=!!j,N=!!M.aoMap,nn=!!M.lightMap,We=!!M.bumpMap,$e=!!M.normalMap,Te=!!M.displacementMap,ct=!!M.emissiveMap,Se=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,V=M.clearcoat>0,Z=M.dispersion>0,ee=M.iridescence>0,Y=M.sheen>0,xe=M.transmission>0,he=E&&!!M.anisotropyMap,ge=V&&!!M.clearcoatMap,qe=V&&!!M.clearcoatNormalMap,se=V&&!!M.clearcoatRoughnessMap,be=ee&&!!M.iridescenceMap,Ce=ee&&!!M.iridescenceThicknessMap,Le=Y&&!!M.sheenColorMap,_e=Y&&!!M.sheenRoughnessMap,je=!!M.specularMap,Fe=!!M.specularColorMap,ot=!!M.specularIntensityMap,F=xe&&!!M.transmissionMap,le=xe&&!!M.thicknessMap,X=!!M.gradientMap,J=!!M.alphaMap,fe=M.alphaTest>0,ue=!!M.alphaHash,Ne=!!M.extensions;let ut=pi;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ut=s.toneMapping);const Lt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:q,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:$t,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:ze,envMap:ht,envMapMode:ht&&j.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:nn,bumpMap:We,normalMap:$e,displacementMap:u&&Te,emissiveMap:ct,normalMapObjectSpace:$e&&M.normalMapType===Hu,normalMapTangentSpace:$e&&M.normalMapType===Mh,metalnessMap:Se,roughnessMap:L,anisotropy:E,anisotropyMap:he,clearcoat:V,clearcoatMap:ge,clearcoatNormalMap:qe,clearcoatRoughnessMap:se,dispersion:Z,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:Ce,sheen:Y,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:je,specularColorMap:Fe,specularIntensityMap:ot,transmission:xe,transmissionMap:F,thicknessMap:le,gradientMap:X,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:fe,alphaHash:ue,combine:M.combine,mapUv:Ie&&_(M.map.channel),aoMapUv:N&&_(M.aoMap.channel),lightMapUv:nn&&_(M.lightMap.channel),bumpMapUv:We&&_(M.bumpMap.channel),normalMapUv:$e&&_(M.normalMap.channel),displacementMapUv:Te&&_(M.displacementMap.channel),emissiveMapUv:ct&&_(M.emissiveMap.channel),metalnessMapUv:Se&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:he&&_(M.anisotropyMap.channel),clearcoatMapUv:ge&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(M.sheenRoughnessMap.channel),specularMapUv:je&&_(M.specularMap.channel),specularColorMapUv:Fe&&_(M.specularColorMap.channel),specularIntensityMapUv:ot&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:le&&_(M.thicknessMap.channel),alphaMapUv:J&&_(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($e||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Ie||J),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:U,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ee,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&Xe.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)x.push(R),x.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(x,M),y(x,M),x.push(s.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function v(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const x=g[M.type];let R;if(x){const D=Cn[x];R=Df.clone(D.uniforms)}else R=M.uniforms;return R}function S(M,x){let R;for(let D=0,I=d.length;D<I;D++){const k=d[D];if(k.cacheKey===x){R=k,++R.usedTimes;break}}return R===void 0&&(R=new N_(s,x,M,r),d.push(R)),R}function A(M){if(--M.usedTimes===0){const x=d.indexOf(M);d[x]=d[d.length-1],d.pop(),M.destroy()}}function T(M){c.remove(M)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:P}}function z_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function H_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ed(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ad(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,u,f,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function o(h,u,f,g,_,m){const p=a(h,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,u,f,g,_,m){const p=a(h,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||H_),n.length>1&&n.sort(u||Ed),i.length>1&&i.sort(u||Ed)}function d(){for(let h=e,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:d,sort:l}}function G_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ad,s.set(n,[a])):i>=r.length?(a=new Ad,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function V_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Re};break;case"SpotLight":t={position:new C,direction:new C,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function W_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $_=0;function j_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X_(s){const e=new V_,t=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,r=new Pe,a=new Pe;function o(l){let d=0,h=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,b=0,S=0,A=0,T=0;l.sort(j_);for(let M=0,x=l.length;M<x;M++){const R=l[M],D=R.color,I=R.intensity,k=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*I,h+=D.g*I,u+=D.b*I;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],I);T++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=G,f++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(D).multiplyScalar(I),G.distance=k,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;const j=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=j.matrix,R.castShadow){const H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=z,b++}_++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(D).multiplyScalar(I),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=G,g++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(I),G.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=T,n.version=$_++)}function c(l,d){let h=0,u=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const y=l[p];if(y.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(y.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function wd(s){const e=new X_(s),t=[],n=[];function i(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function q_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new wd(s),e.set(i,[o])):r>=a.length?(o=new wd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(s,e,t){let n=new Oc;const i=new Me,r=new Me,a=new Ze,o=new qf({depthPacking:zu}),c=new Kf,l={},d=t.maxTextureSize,h={[En]:Bt,[Bt]:En,[Ut]:Ut},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:K_,fragmentShader:Y_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(A,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(fi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==Vn&&this.type===Vn,k=p===Vn&&this.type!==Vn;for(let z=0,G=A.length;z<G;z++){const j=A[z],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const ne=H.getFrameExtents();if(i.multiply(ne),r.copy(H.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ne.x),i.x=r.x*ne.x,H.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ne.y),i.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||I===!0||k===!0){const oe=this.type!==Vn?{minFilter:Wt,magFilter:Wt}:{};H.map!==null&&H.map.dispose(),H.map=new Ui(i.x,i.y,oe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const re=H.getViewportCount();for(let oe=0;oe<re;oe++){const Ee=H.getViewport(oe);a.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),D.viewport(a),H.updateMatrices(j,oe),n=H.getFrustum(),b(T,P,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Vn&&v(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,x,R)};function v(A,T){const P=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ui(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,P,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,P,f,_,null)}function y(A,T,P,M){let x=null;const R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=P.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=x.uuid,I=T.uuid;let k=l[D];k===void 0&&(k={},l[D]=k);let z=k[I];z===void 0&&(z=x.clone(),k[I]=z,T.addEventListener("dispose",S)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Vn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const D=s.properties.get(x);D.light=P}return x}function b(A,T,P,M,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const I=e.update(A),k=A.material;if(Array.isArray(k)){const z=I.groups;for(let G=0,j=z.length;G<j;G++){const H=z[G],ne=k[H.materialIndex];if(ne&&ne.visible){const re=y(A,ne,M,x);A.onBeforeShadow(s,A,T,P,I,re,H),s.renderBufferDirect(P,null,I,re,A,H),A.onAfterShadow(s,A,T,P,I,re,H)}}}else if(k.visible){const z=y(A,k,M,x);A.onBeforeShadow(s,A,T,P,I,z,null),s.renderBufferDirect(P,null,I,z,A,null),A.onAfterShadow(s,A,T,P,I,z,null)}}const D=A.children;for(let I=0,k=D.length;I<k;I++)b(D[I],T,P,M,x)}function S(A){A.target.removeEventListener("dispose",S);for(const P in l){const M=l[P],x=A.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const J_={[wo]:Ro,[Po]:Lo,[Co]:Do,[ys]:Io,[Ro]:wo,[Lo]:Po,[Do]:Co,[Io]:ys};function Q_(s,e){function t(){let F=!1;const le=new Ze;let X=null;const J=new Ze(0,0,0,0);return{setMask:function(fe){X!==fe&&!F&&(s.colorMask(fe,fe,fe,fe),X=fe)},setLocked:function(fe){F=fe},setClear:function(fe,ue,Ne,ut,Lt){Lt===!0&&(fe*=ut,ue*=ut,Ne*=ut),le.set(fe,ue,Ne,ut),J.equals(le)===!1&&(s.clearColor(fe,ue,Ne,ut),J.copy(le))},reset:function(){F=!1,X=null,J.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,X=null,J=null,fe=null;return{setReversed:function(ue){if(le!==ue){const Ne=e.get("EXT_clip_control");le?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const ut=fe;fe=null,this.setClear(ut)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?ae(s.DEPTH_TEST):U(s.DEPTH_TEST)},setMask:function(ue){X!==ue&&!F&&(s.depthMask(ue),X=ue)},setFunc:function(ue){if(le&&(ue=J_[ue]),J!==ue){switch(ue){case wo:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Po:s.depthFunc(s.LESS);break;case ys:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Io:s.depthFunc(s.GEQUAL);break;case Lo:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=ue}},setLocked:function(ue){F=ue},setClear:function(ue){fe!==ue&&(le&&(ue=1-ue),s.clearDepth(ue),fe=ue)},reset:function(){F=!1,X=null,J=null,fe=null,le=!1}}}function i(){let F=!1,le=null,X=null,J=null,fe=null,ue=null,Ne=null,ut=null,Lt=null;return{setTest:function(et){F||(et?ae(s.STENCIL_TEST):U(s.STENCIL_TEST))},setMask:function(et){le!==et&&!F&&(s.stencilMask(et),le=et)},setFunc:function(et,pn,Un){(X!==et||J!==pn||fe!==Un)&&(s.stencilFunc(et,pn,Un),X=et,J=pn,fe=Un)},setOp:function(et,pn,Un){(ue!==et||Ne!==pn||ut!==Un)&&(s.stencilOp(et,pn,Un),ue=et,Ne=pn,ut=Un)},setLocked:function(et){F=et},setClear:function(et){Lt!==et&&(s.clearStencil(et),Lt=et)},reset:function(){F=!1,le=null,X=null,J=null,fe=null,ue=null,Ne=null,ut=null,Lt=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,b=null,S=null,A=null,T=new Re(0,0,0),P=0,M=!1,x=null,R=null,D=null,I=null,k=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=j>=2);let ne=null,re={};const oe=s.getParameter(s.SCISSOR_BOX),Ee=s.getParameter(s.VIEWPORT),Ge=new Ze().fromArray(oe),q=new Ze().fromArray(Ee);function te(F,le,X,J){const fe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(F,ue),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<X;Ne++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(le+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ue}const pe={};pe[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(ys),We(!1),$e(cl),ae(s.CULL_FACE),N(fi);function ae(F){d[F]!==!0&&(s.enable(F),d[F]=!0)}function U(F){d[F]!==!1&&(s.disable(F),d[F]=!1)}function K(F,le){return h[F]!==le?(s.bindFramebuffer(F,le),h[F]=le,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le),!0):!1}function ye(F,le){let X=f,J=!1;if(F){X=u.get(le),X===void 0&&(X=[],u.set(le,X));const fe=F.textures;if(X.length!==fe.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Ne=fe.length;ue<Ne;ue++)X[ue]=s.COLOR_ATTACHMENT0+ue;X.length=fe.length,J=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,J=!0);J&&s.drawBuffers(X)}function Ie(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const ze={[Li]:s.FUNC_ADD,[hu]:s.FUNC_SUBTRACT,[uu]:s.FUNC_REVERSE_SUBTRACT};ze[fu]=s.MIN,ze[pu]=s.MAX;const ht={[mu]:s.ZERO,[gu]:s.ONE,[bu]:s.SRC_COLOR,[Eo]:s.SRC_ALPHA,[Su]:s.SRC_ALPHA_SATURATE,[xu]:s.DST_COLOR,[vu]:s.DST_ALPHA,[_u]:s.ONE_MINUS_SRC_COLOR,[Ao]:s.ONE_MINUS_SRC_ALPHA,[Mu]:s.ONE_MINUS_DST_COLOR,[yu]:s.ONE_MINUS_DST_ALPHA,[Tu]:s.CONSTANT_COLOR,[Eu]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[wu]:s.ONE_MINUS_CONSTANT_ALPHA};function N(F,le,X,J,fe,ue,Ne,ut,Lt,et){if(F===fi){_===!0&&(U(s.BLEND),_=!1);return}if(_===!1&&(ae(s.BLEND),_=!0),F!==du){if(F!==m||et!==M){if((p!==Li||b!==Li)&&(s.blendEquation(s.FUNC_ADD),p=Li,b=Li),et)switch(F){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.ONE,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,S=null,A=null,T.set(0,0,0),P=0,m=F,M=et}return}fe=fe||le,ue=ue||X,Ne=Ne||J,(le!==p||fe!==b)&&(s.blendEquationSeparate(ze[le],ze[fe]),p=le,b=fe),(X!==v||J!==y||ue!==S||Ne!==A)&&(s.blendFuncSeparate(ht[X],ht[J],ht[ue],ht[Ne]),v=X,y=J,S=ue,A=Ne),(ut.equals(T)===!1||Lt!==P)&&(s.blendColor(ut.r,ut.g,ut.b,Lt),T.copy(ut),P=Lt),m=F,M=!1}function nn(F,le){F.side===Ut?U(s.CULL_FACE):ae(s.CULL_FACE);let X=F.side===Bt;le&&(X=!X),We(X),F.blending===gs&&F.transparent===!1?N(fi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;o.setTest(J),J&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):U(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(F){x!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),x=F)}function $e(F){F!==cu?(ae(s.CULL_FACE),F!==R&&(F===cl?s.cullFace(s.BACK):F===lu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):U(s.CULL_FACE),R=F}function Te(F){F!==D&&(G&&s.lineWidth(F),D=F)}function ct(F,le,X){F?(ae(s.POLYGON_OFFSET_FILL),(I!==le||k!==X)&&(s.polygonOffset(le,X),I=le,k=X)):U(s.POLYGON_OFFSET_FILL)}function Se(F){F?ae(s.SCISSOR_TEST):U(s.SCISSOR_TEST)}function L(F){F===void 0&&(F=s.TEXTURE0+z-1),ne!==F&&(s.activeTexture(F),ne=F)}function E(F,le,X){X===void 0&&(ne===null?X=s.TEXTURE0+z-1:X=ne);let J=re[X];J===void 0&&(J={type:void 0,texture:void 0},re[X]=J),(J.type!==F||J.texture!==le)&&(ne!==X&&(s.activeTexture(X),ne=X),s.bindTexture(F,le||pe[F]),J.type=F,J.texture=le)}function V(){const F=re[ne];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(F){Ge.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Ge.copy(F))}function _e(F){q.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function je(F,le){let X=l.get(le);X===void 0&&(X=new WeakMap,l.set(le,X));let J=X.get(F);J===void 0&&(J=s.getUniformBlockIndex(le,F.name),X.set(F,J))}function Fe(F,le){const J=l.get(le).get(F);c.get(le)!==J&&(s.uniformBlockBinding(le,J,F.__bindingPointIndex),c.set(le,J))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ne=null,re={},h={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,b=null,S=null,A=null,T=new Re(0,0,0),P=0,M=!1,x=null,R=null,D=null,I=null,k=null,Ge.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:U,bindFramebuffer:K,drawBuffers:ye,useProgram:Ie,setBlending:N,setMaterial:nn,setFlipSided:We,setCullFace:$e,setLineWidth:Te,setPolygonOffset:ct,setScissorTest:Se,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:ee,texImage2D:be,texImage3D:Ce,updateUBOMapping:je,uniformBlockBinding:Fe,texStorage2D:qe,texStorage3D:se,texSubImage2D:Y,texSubImage3D:xe,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Le,viewport:_e,reset:ot}}function ev(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):or("canvas")}function _(L,E,V){let Z=1;const ee=Se(L);if((ee.width>V||ee.height>V)&&(Z=V/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(Z*ee.width),xe=Math.floor(Z*ee.height);h===void 0&&(h=g(Y,xe));const he=E?g(Y,xe):h;return he.width=Y,he.height=xe,he.getContext("2d").drawImage(L,0,0,Y,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+xe+")."),he}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,E,V,Z,ee=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=E;if(E===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),E===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),E===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),E===s.RGBA){const xe=ee?ma:Xe.getTransfer(Z);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=xe===rt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(L,E){let V;return L?E===null||E===Ni||E===Ts?V=s.DEPTH24_STENCIL8:E===Sn?V=s.DEPTH32F_STENCIL8:E===sr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===Ts?V=s.DEPTH_COMPONENT24:E===Sn?V=s.DEPTH_COMPONENT32F:E===sr&&(V=s.DEPTH_COMPONENT16),V}function S(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==en?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){const E=L.target;E.removeEventListener("dispose",A),P(E),E.isVideoTexture&&d.delete(E)}function T(L){const E=L.target;E.removeEventListener("dispose",T),x(E)}function P(L){const E=n.get(L);if(E.__webglInit===void 0)return;const V=L.source,Z=u.get(V);if(Z){const ee=Z[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(L),Object.keys(Z).length===0&&u.delete(V)}n.remove(L)}function M(L){const E=n.get(L);s.deleteTexture(E.__webglTexture);const V=L.source,Z=u.get(V);delete Z[E.__cacheKey],a.memory.textures--}function x(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ee=0;ee<E.__webglFramebuffer[Z].length;ee++)s.deleteFramebuffer(E.__webglFramebuffer[Z][ee]);else s.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[Z]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let Z=0,ee=V.length;Z<ee;Z++){const Y=n.get(V[Z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(L)}let R=0;function D(){R=0}function I(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function k(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){const V=n.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,L,E);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function G(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function j(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){q(V,L,E);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function H(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){te(V,L,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}const ne={[Ss]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},re={[Wt]:s.NEAREST,[hh]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[aa]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},oe={[Gu]:s.NEVER,[qu]:s.ALWAYS,[Vu]:s.LESS,[Sh]:s.LEQUAL,[Wu]:s.EQUAL,[Xu]:s.GEQUAL,[$u]:s.GREATER,[ju]:s.NOTEQUAL};function Ee(L,E){if(E.type===Sn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===en||E.magFilter===aa||E.magFilter===Js||E.magFilter===jn||E.minFilter===en||E.minFilter===aa||E.minFilter===Js||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ne[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ne[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ne[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,re[E.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==Js&&E.minFilter!==jn||E.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",A));const Z=E.source;let ee=u.get(Z);ee===void 0&&(ee={},u.set(Z,ee));const Y=k(E);if(Y!==L.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[Y].usedTimes++;const xe=ee[L.__cacheKey];xe!==void 0&&(ee[L.__cacheKey].usedTimes--,xe.usedTimes===0&&M(E)),L.__cacheKey=Y,L.__webglTexture=ee[Y].texture}return V}function q(L,E,V){let Z=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=s.TEXTURE_3D);const ee=Ge(L,E),Y=E.source;t.bindTexture(Z,L.__webglTexture,s.TEXTURE0+V);const xe=n.get(Y);if(Y.version!==xe.__version||ee===!0){t.activeTexture(s.TEXTURE0+V);const he=Xe.getPrimaries(Xe.workingColorSpace),ge=E.colorSpace===oi?null:Xe.getPrimaries(E.colorSpace),qe=E.colorSpace===oi||he===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let se=_(E.image,!1,i.maxTextureSize);se=ct(E,se);const be=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type);let Le=y(E.internalFormat,be,Ce,E.colorSpace,E.isVideoTexture);Ee(Z,E);let _e;const je=E.mipmaps,Fe=E.isVideoTexture!==!0,ot=xe.__version===void 0||ee===!0,F=Y.dataReady,le=S(E,se);if(E.isDepthTexture)Le=b(E.format===Es,E.type),ot&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Le,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Le,se.width,se.height,0,be,Ce,null));else if(E.isDataTexture)if(je.length>0){Fe&&ot&&t.texStorage2D(s.TEXTURE_2D,le,Le,je[0].width,je[0].height);for(let X=0,J=je.length;X<J;X++)_e=je[X],Fe?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,_e.width,_e.height,be,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,X,Le,_e.width,_e.height,0,be,Ce,_e.data);E.generateMipmaps=!1}else Fe?(ot&&t.texStorage2D(s.TEXTURE_2D,le,Le,se.width,se.height),F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,se.width,se.height,be,Ce,se.data)):t.texImage2D(s.TEXTURE_2D,0,Le,se.width,se.height,0,be,Ce,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Fe&&ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Le,je[0].width,je[0].height,se.depth);for(let X=0,J=je.length;X<J;X++)if(_e=je[X],E.format!==ln)if(be!==null)if(Fe){if(F)if(E.layerUpdates.size>0){const fe=sd(_e.width,_e.height,E.format,E.type);for(const ue of E.layerUpdates){const Ne=_e.data.subarray(ue*fe/_e.data.BYTES_PER_ELEMENT,(ue+1)*fe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ue,_e.width,_e.height,1,be,Ne)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,se.depth,be,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Le,_e.width,_e.height,se.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?F&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,_e.width,_e.height,se.depth,be,Ce,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Le,_e.width,_e.height,se.depth,0,be,Ce,_e.data)}else{Fe&&ot&&t.texStorage2D(s.TEXTURE_2D,le,Le,je[0].width,je[0].height);for(let X=0,J=je.length;X<J;X++)_e=je[X],E.format!==ln?be!==null?Fe?F&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,_e.width,_e.height,be,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,X,Le,_e.width,_e.height,0,be,Ce,_e.data)}else if(E.isDataArrayTexture)if(Fe){if(ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Le,se.width,se.height,se.depth),F)if(E.layerUpdates.size>0){const X=sd(se.width,se.height,E.format,E.type);for(const J of E.layerUpdates){const fe=se.data.subarray(J*X/se.data.BYTES_PER_ELEMENT,(J+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,be,Ce,fe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,Ce,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,se.width,se.height,se.depth,0,be,Ce,se.data);else if(E.isData3DTexture)Fe?(ot&&t.texStorage3D(s.TEXTURE_3D,le,Le,se.width,se.height,se.depth),F&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,Ce,se.data)):t.texImage3D(s.TEXTURE_3D,0,Le,se.width,se.height,se.depth,0,be,Ce,se.data);else if(E.isFramebufferTexture){if(ot)if(Fe)t.texStorage2D(s.TEXTURE_2D,le,Le,se.width,se.height);else{let X=se.width,J=se.height;for(let fe=0;fe<le;fe++)t.texImage2D(s.TEXTURE_2D,fe,Le,X,J,0,be,Ce,null),X>>=1,J>>=1}}else if(je.length>0){if(Fe&&ot){const X=Se(je[0]);t.texStorage2D(s.TEXTURE_2D,le,Le,X.width,X.height)}for(let X=0,J=je.length;X<J;X++)_e=je[X],Fe?F&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,be,Ce,_e):t.texImage2D(s.TEXTURE_2D,X,Le,be,Ce,_e);E.generateMipmaps=!1}else if(Fe){if(ot){const X=Se(se);t.texStorage2D(s.TEXTURE_2D,le,Le,X.width,X.height)}F&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Ce,se)}else t.texImage2D(s.TEXTURE_2D,0,Le,be,Ce,se);m(E)&&p(Z),xe.__version=Y.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function te(L,E,V){if(E.image.length!==6)return;const Z=Ge(L,E),ee=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const Y=n.get(ee);if(ee.version!==Y.__version||Z===!0){t.activeTexture(s.TEXTURE0+V);const xe=Xe.getPrimaries(Xe.workingColorSpace),he=E.colorSpace===oi?null:Xe.getPrimaries(E.colorSpace),ge=E.colorSpace===oi||xe===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const qe=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,be=[];for(let J=0;J<6;J++)!qe&&!se?be[J]=_(E.image[J],!0,i.maxCubemapSize):be[J]=se?E.image[J].image:E.image[J],be[J]=ct(E,be[J]);const Ce=be[0],Le=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),je=y(E.internalFormat,Le,_e,E.colorSpace),Fe=E.isVideoTexture!==!0,ot=Y.__version===void 0||Z===!0,F=ee.dataReady;let le=S(E,Ce);Ee(s.TEXTURE_CUBE_MAP,E);let X;if(qe){Fe&&ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,le,je,Ce.width,Ce.height);for(let J=0;J<6;J++){X=be[J].mipmaps;for(let fe=0;fe<X.length;fe++){const ue=X[fe];E.format!==ln?Le!==null?Fe?F&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,je,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,ue.width,ue.height,Le,_e,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,je,ue.width,ue.height,0,Le,_e,ue.data)}}}else{if(X=E.mipmaps,Fe&&ot){X.length>0&&le++;const J=Se(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,le,je,J.width,J.height)}for(let J=0;J<6;J++)if(se){Fe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,be[J].width,be[J].height,Le,_e,be[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,be[J].width,be[J].height,0,Le,_e,be[J].data);for(let fe=0;fe<X.length;fe++){const Ne=X[fe].image[J].image;Fe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Ne.width,Ne.height,Le,_e,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,je,Ne.width,Ne.height,0,Le,_e,Ne.data)}}else{Fe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,_e,be[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,Le,_e,be[J]);for(let fe=0;fe<X.length;fe++){const ue=X[fe];Fe?F&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Le,_e,ue.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,je,Le,_e,ue.image[J])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ee.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pe(L,E,V,Z,ee,Y){const xe=r.convert(V.format,V.colorSpace),he=r.convert(V.type),ge=y(V.internalFormat,xe,he,V.colorSpace),qe=n.get(E),se=n.get(V);if(se.__renderTarget=E,!qe.__hasExternalTextures){const be=Math.max(1,E.width>>Y),Ce=Math.max(1,E.height>>Y);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ge,be,Ce,E.depth,0,xe,he,null):t.texImage2D(ee,Y,ge,be,Ce,0,xe,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),$e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,ee,se.__webglTexture,0,We(E)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,ee,se.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(L,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){const Z=E.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,Y=b(E.stencilBuffer,ee),xe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=We(E);$e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,Y,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Y,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Y,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,L)}else{const Z=E.textures;for(let ee=0;ee<Z.length;ee++){const Y=Z[ee],xe=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),ge=y(Y.internalFormat,xe,he,Y.colorSpace),qe=We(E);V&&$e(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,ge,E.width,E.height):$e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,ge,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ge,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function U(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const ee=Z.__webglTexture,Y=We(E);if(E.depthTexture.format===bs)$e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(E.depthTexture.format===Es)$e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function K(L){const E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const Z=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=Z}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");U(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=s.createRenderbuffer(),ae(E.__webglDepthbuffer[Z],L,!1);else{const ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ae(E.__webglDepthbuffer,L,!1);else{const Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(L,E,V){const Z=n.get(L);E!==void 0&&pe(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&K(L)}function Ie(L){const E=L.texture,V=n.get(L),Z=n.get(E);L.addEventListener("dispose",T);const ee=L.textures,Y=L.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=E.version,a.memory.textures++),Y){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let ge=0;ge<E.mipmaps.length;ge++)V.__webglFramebuffer[he][ge]=s.createFramebuffer()}else V.__webglFramebuffer[he]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<E.mipmaps.length;he++)V.__webglFramebuffer[he]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(xe)for(let he=0,ge=ee.length;he<ge;he++){const qe=n.get(ee[he]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&$e(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){const ge=ee[he];V.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const qe=r.convert(ge.format,ge.colorSpace),se=r.convert(ge.type),be=y(ge.internalFormat,qe,se,ge.colorSpace,L.isXRRenderTarget===!0),Ce=We(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,be,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,V.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ee(s.TEXTURE_CUBE_MAP,E);for(let he=0;he<6;he++)if(E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)pe(V.__webglFramebuffer[he][ge],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else pe(V.__webglFramebuffer[he],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let he=0,ge=ee.length;he<ge;he++){const qe=ee[he],se=n.get(qe);t.bindTexture(s.TEXTURE_2D,se.__webglTexture),Ee(s.TEXTURE_2D,qe),pe(V.__webglFramebuffer,L,qe,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),m(qe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Ee(he,E),E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)pe(V.__webglFramebuffer[ge],L,E,s.COLOR_ATTACHMENT0,he,ge);else pe(V.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,he,0);m(E)&&p(he),t.unbindTexture()}L.depthBuffer&&K(L)}function ze(L){const E=L.textures;for(let V=0,Z=E.length;V<Z;V++){const ee=E[V];if(m(ee)){const Y=v(L),xe=n.get(ee).__webglTexture;t.bindTexture(Y,xe),p(Y),t.unbindTexture()}}}const ht=[],N=[];function nn(L){if(L.samples>0){if($e(L)===!1){const E=L.textures,V=L.width,Z=L.height;let ee=s.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(L),he=E.length>1;if(he)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);const qe=n.get(E[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,ee,s.NEAREST),c===!0&&(ht.length=0,N.length=0,ht.push(s.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ht.push(Y),N.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);const qe=n.get(E[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function We(L){return Math.min(i.maxSamples,L.samples)}function $e(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(L){const E=a.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function ct(L,E){const V=L.colorSpace,Z=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==$t&&V!==oi&&(Xe.getTransfer(V)===rt?(Z!==ln||ee!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=ye,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=$e}function tv(s,e){function t(n,i=oi){let r;const a=Xe.getTransfer(i);if(n===Kn)return s.UNSIGNED_BYTE;if(n===Rc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return s.BYTE;if(n===fh)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===wc)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===dr)return s.HALF_FLOAT;if(n===mh)return s.ALPHA;if(n===gh)return s.RGB;if(n===ln)return s.RGBA;if(n===bh)return s.LUMINANCE;if(n===_h)return s.LUMINANCE_ALPHA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Es)return s.DEPTH_STENCIL;if(n===Cc)return s.RED;if(n===Ic)return s.RED_INTEGER;if(n===vh)return s.RG;if(n===Lc)return s.RG_INTEGER;if(n===Dc)return s.RGBA_INTEGER;if(n===oa||n===ca||n===la||n===da)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Fo||n===Bo||n===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Ho||n===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Ho)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Wo||n===$o||n===jo||n===Xo||n===qo||n===Ko||n===Yo||n===Zo||n===Jo||n===Qo||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yh||n===rc||n===ac||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const nv={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ki;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`;class rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class av extends Fi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const _=new rv,m=t.getContextAttributes();let p=null,v=null;const y=[],b=[],S=new Me;let A=null;const T=new Vt;T.viewport=new Ze;const P=new Vt;P.viewport=new Ze;const M=[T,P],x=new gp;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=y[q];return te===void 0&&(te=new oo,y[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=y[q];return te===void 0&&(te=new oo,y[q]=te),te.getGripSpace()},this.getHand=function(q){let te=y[q];return te===void 0&&(te=new oo,y[q]=te),te.getHandSpace()};function I(q){const te=b.indexOf(q.inputSource);if(te===-1)return;const pe=y[te];pe!==void 0&&(pe.update(q.inputSource,q.frame,l||a),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",z);for(let q=0;q<y.length;q++){const te=b[q];te!==null&&(b[q]=null,y[q].disconnect(te))}R=null,D=null,_.reset(),e.setRenderTarget(p),f=null,u=null,h=null,i=null,v=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",k),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let pe=null,ae=null,U=null;m.depth&&(U=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?Es:bs,ae=m.stencil?Ts:Ni);const K={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};h=new XRWebGLBinding(i,t),u=h.createProjectionLayer(K),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ui(u.textureWidth,u.textureHeight,{format:ln,type:Kn,depthTexture:new Bh(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ui(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(q){for(let te=0;te<q.removed.length;te++){const pe=q.removed[te],ae=b.indexOf(pe);ae>=0&&(b[ae]=null,y[ae].disconnect(pe))}for(let te=0;te<q.added.length;te++){const pe=q.added[te];let ae=b.indexOf(pe);if(ae===-1){for(let K=0;K<y.length;K++)if(K>=b.length){b.push(pe),ae=K;break}else if(b[K]===null){b[K]=pe,ae=K;break}if(ae===-1)break}const U=y[ae];U&&U.connect(pe)}}const G=new C,j=new C;function H(q,te,pe){G.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(pe.matrixWorld);const ae=G.distanceTo(j),U=te.projectionMatrix.elements,K=pe.projectionMatrix.elements,ye=U[14]/(U[10]-1),Ie=U[14]/(U[10]+1),ze=(U[9]+1)/U[5],ht=(U[9]-1)/U[5],N=(U[8]-1)/U[0],nn=(K[8]+1)/K[0],We=ye*N,$e=ye*nn,Te=ae/(-N+nn),ct=Te*-N;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ct),q.translateZ(Te),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),U[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Se=ye+Te,L=Ie+Te,E=We-ct,V=$e+(ae-ct),Z=ze*Ie/L*Se,ee=ht*Ie/L*Se;q.projectionMatrix.makePerspective(E,V,Z,ee,Se,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ne(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let te=q.near,pe=q.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),x.near=P.near=T.near=te,x.far=P.far=T.far=pe,(R!==x.near||D!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,D=x.far),T.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,x.layers.mask=T.layers.mask|P.layers.mask;const ae=q.parent,U=x.cameras;ne(x,ae);for(let K=0;K<U.length;K++)ne(U[K],ae);U.length===2?H(x,T,P):x.projectionMatrix.copy(T.projectionMatrix),re(q,x,ae)};function re(q,te,pe){pe===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=As*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let oe=null;function Ee(q,te){if(d=te.getViewerPose(l||a),g=te,d!==null){const pe=d.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ae=!1;pe.length!==x.cameras.length&&(x.cameras.length=0,ae=!0);for(let K=0;K<pe.length;K++){const ye=pe[K];let Ie=null;if(f!==null)Ie=f.getViewport(ye);else{const ht=h.getViewSubImage(u,ye);Ie=ht.viewport,K===0&&(e.setRenderTargetTextures(v,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(v))}let ze=M[K];ze===void 0&&(ze=new Vt,ze.layers.enable(K),ze.viewport=new Ze,M[K]=ze),ze.matrix.fromArray(ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),K===0&&(x.matrix.copy(ze.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ae===!0&&x.cameras.push(ze)}const U=i.enabledFeatures;if(U&&U.includes("depth-sensing")){const K=h.getDepthInformation(pe[0]);K&&K.isValid&&K.texture&&_.init(e,K,i.renderState)}}for(let pe=0;pe<y.length;pe++){const ae=b[pe],U=y[pe];ae!==null&&U!==void 0&&U.update(ae,te,l||a)}oe&&oe(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const Ge=new Vh;Ge.setAnimationLoop(Ee),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}}const Ei=new un,ov=new Pe;function cv(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,b=v.envMapRotation;y&&(m.envMap.value=y,Ei.copy(b),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(Ei)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lv(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const b=y.program;n.uniformBlockBinding(v,b)}function l(v,y){let b=i[v.id];b===void 0&&(g(v),b=d(v),i[v.id]=b,v.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(v,S);const A=e.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function d(v){const y=h();v.__bindingPointIndex=y;const b=s.createBuffer(),S=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=i[v.id],b=v.uniforms,S=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,T=b.length;A<T;A++){const P=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,x=P.length;M<x;M++){const R=P[M];if(f(R,A,M,S)===!0){const D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let z=0;z<I.length;z++){const G=I[z],j=_(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,D+k,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,b,S){const A=v.value,T=y+"_"+b;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{const P=S[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return S[T]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){const y=v.uniforms;let b=0;const S=16;for(let T=0,P=y.length;T<P;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,R=M.length;x<R;x++){const D=M[x],I=Array.isArray(D.value)?D.value:[D.value];for(let k=0,z=I.length;k<z;k++){const G=I[k],j=_(G),H=b%S,ne=H%j.boundary,re=H+ne;b+=ne,re!==0&&S-re<j.storage&&(b+=S-re),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=j.storage}}}const A=b%S;return A>0&&(b+=S-A),v.__size=b,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class dv{constructor(e={}){const{canvas:t=uf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=pi,this.toneMappingExposure=1;const b=this;let S=!1,A=0,T=0,P=null,M=-1,x=null;const R=new Ze,D=new Ze;let I=null;const k=new Re(0);let z=0,G=t.width,j=t.height,H=1,ne=null,re=null;const oe=new Ze(0,0,G,j),Ee=new Ze(0,0,G,j);let Ge=!1;const q=new Oc;let te=!1,pe=!1;this.transmissionResolutionScale=1;const ae=new Pe,U=new Pe,K=new C,ye=new Ze,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function ht(){return P===null?H:1}let N=n;function nn(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lr}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){const B="webgl2";if(N=nn(B,w),N===null)throw nn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let We,$e,Te,ct,Se,L,E,V,Z,ee,Y,xe,he,ge,qe,se,be,Ce,Le,_e,je,Fe,ot,F;function le(){We=new vb(N),We.init(),Fe=new tv(N,We),$e=new fb(N,We,e,Fe),Te=new Q_(N,We),$e.reverseDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),ct=new Mb(N),Se=new z_,L=new ev(N,We,Te,Se,$e,Fe,ct),E=new mb(b),V=new _b(b),Z=new Pp(N),ot=new hb(N,Z),ee=new yb(N,Z,ct,ot),Y=new Tb(N,ee,Z,ct),Le=new Sb(N,$e,L),se=new pb(Se),xe=new O_(b,E,V,We,$e,ot,se),he=new cv(b,Se),ge=new G_,qe=new q_(We),Ce=new db(b,E,V,Te,Y,f,c),be=new Z_(b,Y,$e),F=new lv(N,ct,$e,Te),_e=new ub(N,We,ct),je=new xb(N,We,ct),ct.programs=xe.programs,b.capabilities=$e,b.extensions=We,b.properties=Se,b.renderLists=ge,b.shadowMap=be,b.state=Te,b.info=ct}le();const X=new av(b,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=We.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=We.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,B,W=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=B,t.width=Math.floor(w*H),t.height=Math.floor(B*H),W===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(G*H,j*H).floor()},this.setDrawingBufferSize=function(w,B,W){G=w,j=B,H=W,t.width=Math.floor(w*W),t.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,B,W,$){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,B,W,$),Te.viewport(R.copy(oe).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,B,W,$){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,B,W,$),Te.scissor(D.copy(Ee).multiplyScalar(H).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){Te.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(w=!0,B=!0,W=!0){let $=0;if(w){let O=!1;if(P!==null){const ie=P.texture.format;O=ie===Dc||ie===Lc||ie===Ic}if(O){const ie=P.texture.type,de=ie===Kn||ie===Ni||ie===sr||ie===Ts||ie===Rc||ie===Pc,me=Ce.getClearColor(),ve=Ce.getClearAlpha(),De=me.r,ke=me.g,Ae=me.b;de?(g[0]=De,g[1]=ke,g[2]=Ae,g[3]=ve,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=De,_[1]=ke,_[2]=Ae,_[3]=ve,N.clearBufferiv(N.COLOR,0,_))}else $|=N.COLOR_BUFFER_BIT}B&&($|=N.DEPTH_BUFFER_BIT),W&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ce.dispose(),ge.dispose(),qe.dispose(),Se.dispose(),E.dispose(),V.dispose(),Y.dispose(),ot.dispose(),F.dispose(),xe.dispose(),X.dispose(),X.removeEventListener("sessionstart",tl),X.removeEventListener("sessionend",nl),_i.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const w=ct.autoReset,B=be.enabled,W=be.autoUpdate,$=be.needsUpdate,O=be.type;le(),ct.autoReset=w,be.enabled=B,be.autoUpdate=W,be.needsUpdate=$,be.type=O}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ne(w){const B=w.target;B.removeEventListener("dispose",Ne),ut(B)}function ut(w){Lt(w),Se.remove(w)}function Lt(w){const B=Se.get(w).programs;B!==void 0&&(B.forEach(function(W){xe.releaseProgram(W)}),w.isShaderMaterial&&xe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,$,O,ie){B===null&&(B=Ie);const de=O.isMesh&&O.matrixWorld.determinant()<0,me=eu(w,B,W,$,O);Te.setMaterial($,de);let ve=W.index,De=1;if($.wireframe===!0){if(ve=ee.getWireframeAttribute(W),ve===void 0)return;De=2}const ke=W.drawRange,Ae=W.attributes.position;let Ke=ke.start*De,Je=(ke.start+ke.count)*De;ie!==null&&(Ke=Math.max(Ke,ie.start*De),Je=Math.min(Je,(ie.start+ie.count)*De)),ve!==null?(Ke=Math.max(Ke,0),Je=Math.min(Je,ve.count)):Ae!=null&&(Ke=Math.max(Ke,0),Je=Math.min(Je,Ae.count));const bt=Je-Ke;if(bt<0||bt===1/0)return;ot.setup(O,$,me,W,ve);let ft,Ye=_e;if(ve!==null&&(ft=Z.get(ve),Ye=je,Ye.setIndex(ft)),O.isMesh)$.wireframe===!0?(Te.setLineWidth($.wireframeLinewidth*ht()),Ye.setMode(N.LINES)):Ye.setMode(N.TRIANGLES);else if(O.isLine){let we=$.linewidth;we===void 0&&(we=1),Te.setLineWidth(we*ht()),O.isLineSegments?Ye.setMode(N.LINES):O.isLineLoop?Ye.setMode(N.LINE_LOOP):Ye.setMode(N.LINE_STRIP)}else O.isPoints?Ye.setMode(N.POINTS):O.isSprite&&Ye.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const we=O._multiDrawStarts,Ct=O._multiDrawCounts,Qe=O._multiDrawCount,mn=ve?Z.get(ve).bytesPerElement:1,Bi=Se.get($).currentProgram.getUniforms();for(let Yt=0;Yt<Qe;Yt++)Bi.setValue(N,"_gl_DrawID",Yt),Ye.render(we[Yt]/mn,Ct[Yt])}else if(O.isInstancedMesh)Ye.renderInstances(Ke,bt,O.count);else if(W.isInstancedBufferGeometry){const we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,we);Ye.renderInstances(Ke,bt,Ct)}else Ye.render(Ke,bt)};function et(w,B,W){w.transparent===!0&&w.side===Ut&&w.forceSinglePass===!1?(w.side=Bt,w.needsUpdate=!0,fr(w,B,W),w.side=En,w.needsUpdate=!0,fr(w,B,W),w.side=Ut):fr(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=qe.get(W),p.init(B),y.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==W&&w.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const $=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ie=O.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){const me=ie[de];et(me,W,O),$.add(me)}else et(ie,W,O),$.add(ie)}),y.pop(),p=null,$},this.compileAsync=function(w,B,W=null){const $=this.compile(w,B,W);return new Promise(O=>{function ie(){if($.forEach(function(de){Se.get(de).currentProgram.isReady()&&$.delete(de)}),$.size===0){O(w);return}setTimeout(ie,10)}We.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let pn=null;function Un(w){pn&&pn(w)}function tl(){_i.stop()}function nl(){_i.start()}const _i=new Vh;_i.setAnimationLoop(Un),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(w){pn=w,X.setAnimationLoop(w),w===null?_i.stop():_i.start()},X.addEventListener("sessionstart",tl),X.addEventListener("sessionend",nl),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,B,P),p=qe.get(w,y.length),p.init(B),y.push(p),U.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(U),pe=this.localClippingEnabled,te=se.init(this.clippingPlanes,pe),m=ge.get(w,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){const ie=b.xr.getDepthSensingMesh();ie!==null&&wa(ie,B,-1/0,b.sortObjects)}wa(w,B,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ne,re),ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ze&&Ce.addToRenderList(m,w),this.info.render.frame++,te===!0&&se.beginShadows();const W=p.state.shadowsArray;be.render(W,w,B),te===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ie=B.cameras;if(O.length>0)for(let de=0,me=ie.length;de<me;de++){const ve=ie[de];sl($,O,w,ve)}ze&&Ce.render(w);for(let de=0,me=ie.length;de<me;de++){const ve=ie[de];il(m,w,ve,ve.viewport)}}else O.length>0&&sl($,O,w,B),ze&&Ce.render(w),il(m,w,B);P!==null&&T===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(b,w,B),ot.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],te===!0&&se.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function wa(w,B,W,$){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){$&&ye.setFromMatrixPosition(w.matrixWorld).applyMatrix4(U);const de=Y.update(w),me=w.material;me.visible&&m.push(w,de,me,W,ye.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const de=Y.update(w),me=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ye.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ye.copy(de.boundingSphere.center)),ye.applyMatrix4(w.matrixWorld).applyMatrix4(U)),Array.isArray(me)){const ve=de.groups;for(let De=0,ke=ve.length;De<ke;De++){const Ae=ve[De],Ke=me[Ae.materialIndex];Ke&&Ke.visible&&m.push(w,de,Ke,W,ye.z,Ae)}}else me.visible&&m.push(w,de,me,W,ye.z,null)}}const ie=w.children;for(let de=0,me=ie.length;de<me;de++)wa(ie[de],B,W,$)}function il(w,B,W,$){const O=w.opaque,ie=w.transmissive,de=w.transparent;p.setupLightsView(W),te===!0&&se.setGlobalState(b.clippingPlanes,W),$&&Te.viewport(R.copy($)),O.length>0&&ur(O,B,W),ie.length>0&&ur(ie,B,W),de.length>0&&ur(de,B,W),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function sl(w,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ui(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?dr:Kn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const ie=p.state.transmissionRenderTarget[$.id],de=$.viewport||R;ie.setSize(de.z*b.transmissionResolutionScale,de.w*b.transmissionResolutionScale);const me=b.getRenderTarget();b.setRenderTarget(ie),b.getClearColor(k),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),ze&&Ce.render(W);const ve=b.toneMapping;b.toneMapping=pi;const De=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),te===!0&&se.setGlobalState(b.clippingPlanes,$),ur(w,W,$),L.updateMultisampleRenderTarget(ie),L.updateRenderTargetMipmap(ie),We.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ae=0,Ke=B.length;Ae<Ke;Ae++){const Je=B[Ae],bt=Je.object,ft=Je.geometry,Ye=Je.material,we=Je.group;if(Ye.side===Ut&&bt.layers.test($.layers)){const Ct=Ye.side;Ye.side=Bt,Ye.needsUpdate=!0,rl(bt,W,$,ft,Ye,we),Ye.side=Ct,Ye.needsUpdate=!0,ke=!0}}ke===!0&&(L.updateMultisampleRenderTarget(ie),L.updateRenderTargetMipmap(ie))}b.setRenderTarget(me),b.setClearColor(k,z),De!==void 0&&($.viewport=De),b.toneMapping=ve}function ur(w,B,W){const $=B.isScene===!0?B.overrideMaterial:null;for(let O=0,ie=w.length;O<ie;O++){const de=w[O],me=de.object,ve=de.geometry,De=$===null?de.material:$,ke=de.group;me.layers.test(W.layers)&&rl(me,B,W,ve,De,ke)}}function rl(w,B,W,$,O,ie){w.onBeforeRender(b,B,W,$,O,ie),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(b,B,W,$,w,ie),O.transparent===!0&&O.side===Ut&&O.forceSinglePass===!1?(O.side=Bt,O.needsUpdate=!0,b.renderBufferDirect(W,B,$,O,w,ie),O.side=En,O.needsUpdate=!0,b.renderBufferDirect(W,B,$,O,w,ie),O.side=Ut):b.renderBufferDirect(W,B,$,O,w,ie),w.onAfterRender(b,B,W,$,O,ie)}function fr(w,B,W){B.isScene!==!0&&(B=Ie);const $=Se.get(w),O=p.state.lights,ie=p.state.shadowsArray,de=O.state.version,me=xe.getParameters(w,O.state,ie,B,W),ve=xe.getProgramCacheKey(me);let De=$.programs;$.environment=w.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Ne),De=new Map,$.programs=De);let ke=De.get(ve);if(ke!==void 0){if($.currentProgram===ke&&$.lightsStateVersion===de)return ol(w,me),ke}else me.uniforms=xe.getUniforms(w),w.onBeforeCompile(me,b),ke=xe.acquireProgram(me,ve),De.set(ve,ke),$.uniforms=me.uniforms;const Ae=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=se.uniform),ol(w,me),$.needsLights=nu(w),$.lightsStateVersion=de,$.needsLights&&(Ae.ambientLightColor.value=O.state.ambient,Ae.lightProbe.value=O.state.probe,Ae.directionalLights.value=O.state.directional,Ae.directionalLightShadows.value=O.state.directionalShadow,Ae.spotLights.value=O.state.spot,Ae.spotLightShadows.value=O.state.spotShadow,Ae.rectAreaLights.value=O.state.rectArea,Ae.ltc_1.value=O.state.rectAreaLTC1,Ae.ltc_2.value=O.state.rectAreaLTC2,Ae.pointLights.value=O.state.point,Ae.pointLightShadows.value=O.state.pointShadow,Ae.hemisphereLights.value=O.state.hemi,Ae.directionalShadowMap.value=O.state.directionalShadowMap,Ae.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ae.spotShadowMap.value=O.state.spotShadowMap,Ae.spotLightMatrix.value=O.state.spotLightMatrix,Ae.spotLightMap.value=O.state.spotLightMap,Ae.pointShadowMap.value=O.state.pointShadowMap,Ae.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=ke,$.uniformsList=null,ke}function al(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=ua.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ol(w,B){const W=Se.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function eu(w,B,W,$,O){B.isScene!==!0&&(B=Ie),L.resetTextureUnits();const ie=B.fog,de=$.isMeshStandardMaterial?B.environment:null,me=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$t,ve=($.isMeshStandardMaterial?V:E).get($.envMap||de),De=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ae=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,Je=!!W.morphAttributes.color;let bt=pi;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(bt=b.toneMapping);const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=ft!==void 0?ft.length:0,we=Se.get($),Ct=p.state.lights;if(te===!0&&(pe===!0||w!==x)){const zt=w===x&&$.id===M;se.setState($,w,zt)}let Qe=!1;$.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ct.state.version||we.outputColorSpace!==me||O.isBatchedMesh&&we.batching===!1||!O.isBatchedMesh&&we.batching===!0||O.isBatchedMesh&&we.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&we.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&we.instancing===!1||!O.isInstancedMesh&&we.instancing===!0||O.isSkinnedMesh&&we.skinning===!1||!O.isSkinnedMesh&&we.skinning===!0||O.isInstancedMesh&&we.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&we.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&we.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&we.instancingMorph===!1&&O.morphTexture!==null||we.envMap!==ve||$.fog===!0&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==De||we.vertexTangents!==ke||we.morphTargets!==Ae||we.morphNormals!==Ke||we.morphColors!==Je||we.toneMapping!==bt||we.morphTargetsCount!==Ye)&&(Qe=!0):(Qe=!0,we.__version=$.version);let mn=we.currentProgram;Qe===!0&&(mn=fr($,B,O));let Bi=!1,Yt=!1,Us=!1;const lt=mn.getUniforms(),sn=we.uniforms;if(Te.useProgram(mn.program)&&(Bi=!0,Yt=!0,Us=!0),$.id!==M&&(M=$.id,Yt=!0),Bi||x!==w){Te.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),pf(ae),mf(ae),lt.setValue(N,"projectionMatrix",ae)):lt.setValue(N,"projectionMatrix",w.projectionMatrix),lt.setValue(N,"viewMatrix",w.matrixWorldInverse);const Xt=lt.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,K.setFromMatrixPosition(w.matrixWorld)),$e.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&lt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Yt=!0,Us=!0)}if(O.isSkinnedMesh){lt.setOptional(N,O,"bindMatrix"),lt.setOptional(N,O,"bindMatrixInverse");const zt=O.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),lt.setValue(N,"boneTexture",zt.boneTexture,L))}O.isBatchedMesh&&(lt.setOptional(N,O,"batchingTexture"),lt.setValue(N,"batchingTexture",O._matricesTexture,L),lt.setOptional(N,O,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",O._indirectTexture,L),lt.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",O._colorsTexture,L));const rn=W.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Le.update(O,W,mn),(Yt||we.receiveShadow!==O.receiveShadow)&&(we.receiveShadow=O.receiveShadow,lt.setValue(N,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(sn.envMap.value=ve,sn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),Yt&&(lt.setValue(N,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&tu(sn,Us),ie&&$.fog===!0&&he.refreshFogUniforms(sn,ie),he.refreshMaterialUniforms(sn,$,H,j,p.state.transmissionRenderTarget[w.id]),ua.upload(N,al(we),sn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ua.upload(N,al(we),sn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&lt.setValue(N,"center",O.center),lt.setValue(N,"modelViewMatrix",O.modelViewMatrix),lt.setValue(N,"normalMatrix",O.normalMatrix),lt.setValue(N,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const zt=$.uniformsGroups;for(let Xt=0,Ra=zt.length;Xt<Ra;Xt++){const vi=zt[Xt];F.update(vi,mn),F.bind(vi,mn)}}return mn}function tu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function nu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,B,W){Se.get(w.texture).__webglTexture=B,Se.get(w.depthTexture).__webglTexture=W;const $=Se.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const W=Se.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const iu=N.createFramebuffer();this.setRenderTarget=function(w,B=0,W=0){P=w,A=B,T=W;let $=!0,O=null,ie=!1,de=!1;if(w){const ve=Se.get(w);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(ve.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(ve.__hasExternalTextures)L.rebindTextures(w,Se.get(w.texture).__webglTexture,Se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ae=w.depthTexture;if(ve.__boundDepthTexture!==Ae){if(Ae!==null&&Se.has(Ae)&&(w.width!==Ae.image.width||w.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(de=!0);const ke=Se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?O=ke[B][W]:O=ke[B],ie=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?O=Se.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[W]:O=ke,R.copy(w.viewport),D.copy(w.scissor),I=w.scissorTest}else R.copy(oe).multiplyScalar(H).floor(),D.copy(Ee).multiplyScalar(H).floor(),I=Ge;if(W!==0&&(O=iu),Te.bindFramebuffer(N.FRAMEBUFFER,O)&&$&&Te.drawBuffers(w,O),Te.viewport(R),Te.scissor(D),Te.setScissorTest(I),ie){const ve=Se.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,W)}else if(de){const ve=Se.get(w.texture),De=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,W,De)}else if(w!==null&&W!==0){const ve=Se.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(w,B,W,$,O,ie,de){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){Te.bindFramebuffer(N.FRAMEBUFFER,me);try{const ve=w.texture,De=ve.format,ke=ve.type;if(!$e.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-$&&W>=0&&W<=w.height-O&&N.readPixels(B,W,$,O,Fe.convert(De),Fe.convert(ke),ie)}finally{const ve=P!==null?Se.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,$,O,ie,de){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){const ve=w.texture,De=ve.format,ke=ve.type;if(!$e.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-$&&W>=0&&W<=w.height-O){Te.bindFramebuffer(N.FRAMEBUFFER,me);const Ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(B,W,$,O,Fe.convert(De),Fe.convert(ke),0);const Ke=P!==null?Se.get(P).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,Ke);const Je=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ff(N,Je,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Ae),N.deleteSync(Je),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,W=0){w.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-W),O=Math.floor(w.image.width*$),ie=Math.floor(w.image.height*$),de=B!==null?B.x:0,me=B!==null?B.y:0;L.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,de,me,O,ie),Te.unbindTexture()};const su=N.createFramebuffer(),ru=N.createFramebuffer();this.copyTextureToTexture=function(w,B,W=null,$=null,O=0,ie=null){w.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],B=arguments[2],ie=arguments[3]||0,W=null),ie===null&&(O!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=O,O=0):ie=0);let de,me,ve,De,ke,Ae,Ke,Je,bt;const ft=w.isCompressedTexture?w.mipmaps[ie]:w.image;if(W!==null)de=W.max.x-W.min.x,me=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,De=W.min.x,ke=W.min.y,Ae=W.isBox3?W.min.z:0;else{const rn=Math.pow(2,-O);de=Math.floor(ft.width*rn),me=Math.floor(ft.height*rn),w.isDataArrayTexture?ve=ft.depth:w.isData3DTexture?ve=Math.floor(ft.depth*rn):ve=1,De=0,ke=0,Ae=0}$!==null?(Ke=$.x,Je=$.y,bt=$.z):(Ke=0,Je=0,bt=0);const Ye=Fe.convert(B.format),we=Fe.convert(B.type);let Ct;B.isData3DTexture?(L.setTexture3D(B,0),Ct=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ct=N.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const Qe=N.getParameter(N.UNPACK_ROW_LENGTH),mn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Bi=N.getParameter(N.UNPACK_SKIP_PIXELS),Yt=N.getParameter(N.UNPACK_SKIP_ROWS),Us=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,De),N.pixelStorei(N.UNPACK_SKIP_ROWS,ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ae);const lt=w.isDataArrayTexture||w.isData3DTexture,sn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const rn=Se.get(w),zt=Se.get(B),Xt=Se.get(rn.__renderTarget),Ra=Se.get(zt.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let vi=0;vi<ve;vi++)lt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(w).__webglTexture,O,Ae+vi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.get(B).__webglTexture,ie,bt+vi)),N.blitFramebuffer(De,ke,de,me,Ke,Je,de,me,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||Se.has(w)){const rn=Se.get(w),zt=Se.get(B);Te.bindFramebuffer(N.READ_FRAMEBUFFER,su),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,ru);for(let Xt=0;Xt<ve;Xt++)lt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rn.__webglTexture,O,Ae+Xt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rn.__webglTexture,O),sn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,ie,bt+Xt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,ie),O!==0?N.blitFramebuffer(De,ke,de,me,Ke,Je,de,me,N.COLOR_BUFFER_BIT,N.NEAREST):sn?N.copyTexSubImage3D(Ct,ie,Ke,Je,bt+Xt,De,ke,de,me):N.copyTexSubImage2D(Ct,ie,Ke,Je,De,ke,de,me);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else sn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ct,ie,Ke,Je,bt,de,me,ve,Ye,we,ft.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,ie,Ke,Je,bt,de,me,ve,Ye,ft.data):N.texSubImage3D(Ct,ie,Ke,Je,bt,de,me,ve,Ye,we,ft):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,Ke,Je,de,me,Ye,we,ft.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,Ke,Je,ft.width,ft.height,Ye,ft.data):N.texSubImage2D(N.TEXTURE_2D,ie,Ke,Je,de,me,Ye,we,ft);N.pixelStorei(N.UNPACK_ROW_LENGTH,Qe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Us),ie===0&&B.generateMipmaps&&N.generateMipmap(Ct),Te.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W=null,$=null,O=0){return w.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,w=arguments[2],B=arguments[3],O=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,W,$,O)},this.initRenderTarget=function(w){Se.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){A=0,T=0,P=null,Te.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}const Rd={type:"change"},Xc={type:"start"},qh={type:"end"},Vr=new bi,Pd=new Pn,hv=Math.cos(70*ci.DEG2RAD),yt=new C,qt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},co=1e-6;class uv extends wp{constructor(e,t=null){super(e,t),this.state=at.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Ln,this._lastTargetPosition=new C,this._quat=new Ln().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nd,this._sphericalDelta=new nd,this._scale=1,this._panOffset=new C,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new C,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pv.bind(this),this._onPointerDown=fv.bind(this),this._onPointerUp=mv.bind(this),this._onContextMenu=Mv.bind(this),this._onMouseWheel=_v.bind(this),this._onKeyDown=vv.bind(this),this._onTouchStart=yv.bind(this),this._onTouchMove=xv.bind(this),this._onMouseDown=gv.bind(this),this._onMouseMove=bv.bind(this),this._interceptControlDown=Sv.bind(this),this._interceptControlUp=Tv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rd),this.update(),this.state=at.NONE}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=qt:n>Math.PI&&(n-=qt),i<-Math.PI?i+=qt:i>Math.PI&&(i-=qt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new C(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vr.origin.copy(this.object.position),Vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vr.direction))<hv?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vr.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>co||this._lastTargetPosition.distanceToSquared(this.target)>co?(this.dispatchEvent(Rd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qt/60*this.autoRotateSpeed*e:qt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;yt.copy(i).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-qt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qt*this._rotateDelta.x/t.clientHeight),this._rotateUp(qt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function fv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function pv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function mv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qh),this.state=at.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gv(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=at.DOLLY;break;case ms.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=at.ROTATE}break;case ms.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Xc)}function bv(s){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function _v(s){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(s.preventDefault(),this.dispatchEvent(Xc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(qh))}function vv(s){this.enabled!==!1&&this._handleKeyDown(s)}function yv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=at.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=at.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(Xc)}function xv(s){switch(this._trackPointer(s),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=at.NONE}}function Mv(s){this.enabled!==!1&&s.preventDefault()}function Sv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cd(s,e){if(e===Bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cc||e===xh){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===cc)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Ev extends ks{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new Wv(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=nr.extractUrlBase(e);a=nr.resolveURL(l,this.path)}else a=nr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Hh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Kh){try{a[He.KHR_BINARY_GLTF]=new $v(e)}catch(h){i&&i(h);return}r=JSON.parse(a[He.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new sy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case He.KHR_MATERIALS_UNLIT:a[h]=new Rv;break;case He.KHR_DRACO_MESH_COMPRESSION:a[h]=new jv(r,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:a[h]=new Xv;break;case He.KHR_MESH_QUANTIZATION:a[h]=new qv;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Av(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class wv{constructor(e){this.parser=e,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new Re(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],$t);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new uc(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Gh(d),l.distance=h;break;case"spot":l=new up(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class Rv{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return di}extendParams(e,t,n){const i=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,At))}return Promise.all(i)}}class Pv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Cv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(r)}}class Iv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Lv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Dv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,At)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class kv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Nv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(o[0],o[1],o[2],$t),Promise.all(r)}}class Uv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Fv{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,At)),Promise.all(r)}}class Bv{constructor(e){this.parser=e,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Ov{constructor(e){this.parser=e,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class zv{constructor(e){this.parser=e,this.name=He.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Hv{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Gv{constructor(e){this.parser=e,this.name=He.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Vv{constructor(e){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,i.mode,i.filter),f})})}else return null}}class Wv{constructor(e){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==cn.TRIANGLES&&l.mode!==cn.TRIANGLE_STRIP&&l.mode!==cn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],u=l[0].count,f=[];for(const g of h){const _=new Pe,m=new C,p=new Ln,v=new C(1,1,1),y=new Vf(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&v.fromBufferAttribute(c.SCALE,b),y.setMatrixAt(b,_.compose(m,p,v));for(const b in c)if(b==="_COLOR_0"){const S=c[b];y.instanceColor=new dc(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);dt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Kh="glTF",$s=12,Id={JSON:1313821514,BIN:5130562};class $v{constructor(e){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,$s),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-$s,r=new DataView(e,$s);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Id.JSON){const l=new Uint8Array(e,$s+a,o);this.content=n.decode(l)}else if(c===Id.BIN){const l=$s+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class jv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const h=gc[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=gc[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=vs[u.componentType];l[h]=f.name,c[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(f)},o,l,$t,u)})})}}class Xv{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class qv{constructor(){this.name=He.KHR_MESH_QUANTIZATION}}class Yh extends hr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=i-t,h=(n-t)/d,u=h*h,f=u*h,g=e*l,_=g-l,m=-2*f+3*u,p=f-u,v=1-m,y=p-u+h;for(let b=0;b!==o;b++){const S=a[_+b+o],A=a[_+b+c]*d,T=a[g+b+o],P=a[g+b]*d;r[b]=v*S+y*A+m*T+p*P}return r}}const Kv=new Ln;class Yv extends Yh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Kv.fromArray(r).normalize().toArray(r),r}}const cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ld={9728:Wt,9729:en,9984:hh,9985:aa,9986:Js,9987:jn},Dd={33071:li,33648:pa,10497:Ss},lo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},si={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zv={CUBICSPLINE:void 0,LINEAR:ar,STEP:rr},ho={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Jv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),s.DefaultMaterial}function Ai(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Qv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],u=l[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function ey(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ty(s){let e;const t=s.extensions&&s.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uo(t.attributes):e=s.indices+":"+uo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+uo(s.targets[n]);return e}function uo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function bc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ny(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const iy=new Pe;class sy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new lp(this.options.manager):this.textureLoader=new mp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ai(r,o,i),Wn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(nr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=lo[i.type],o=vs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new mt(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=lo[i.type],l=vs[i.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(v);y||(_=new l(o,p*f,i.count*f/d),y=new Bf(_,f/d),t.cache.add(v,y)),m=new Fc(y,c,u%f/d,g)}else o===null?_=new l(i.count*c):_=new l(o,u,i.count*c),m=new mt(_,c,g);if(i.sparse!==void 0){const p=lo.SCALAR,v=vs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new v(a[1],y,i.sparse.count*p),A=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,P=S.length;T<P;T++){const M=S[T];if(m.setX(M,A[T*c]),c>=2&&m.setY(M,A[T*c+1]),c>=3&&m.setZ(M,A[T*c+2]),c>=4&&m.setW(M,A[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=Ld[u.magFilter]||en,d.minFilter=Ld[u.minFilter]||jn,d.wrapS=Dd[u.wrapS]||Ss,d.wrapT=Dd[u.wrapT]||Ss,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Wt&&d.minFilter!==en,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const u=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Pt(_);m.needsUpdate=!0,u(m)}),t.load(nr.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Wn(h,a),h.userData.mimeType=a.mimeType||ny(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[He.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Fh,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new zc,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return gi}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[He.KHR_MATERIALS_UNLIT]){const h=i[He.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],$t),o.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,At)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ut);const d=r.alphaMode||ho.OPAQUE;if(d===ho.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===ho.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==di&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==di&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==di){const h=r.emissiveFactor;o.emissive=new Re().setRGB(h[0],h[1],h[2],$t)}return r.emissiveTexture!==void 0&&a!==di&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,At)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Wn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ai(i,h,r),h})}createUniqueName(e){const t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return kd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=ty(l),h=i[d];if(h)a.push(h.promise);else{let u;l.extensions&&l.extensions[He.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=kd(new Ot,l,t),i[d]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?Jv(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const _=d[f],m=a[f];let p;const v=l[f];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new zf(_,v):new nt(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?p.geometry=Cd(p.geometry,xh):m.mode===cn.TRIANGLE_FAN&&(p.geometry=Cd(p.geometry,cc));else if(m.mode===cn.LINES)p=new Uh(_,v);else if(m.mode===cn.LINE_STRIP)p=new Hc(_,v);else if(m.mode===cn.LINE_LOOP)p=new jf(_,v);else if(m.mode===cn.POINTS)p=new Xf(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ey(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Wn(p,r),m.extensions&&Ai(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ai(i,h[0],r),h[0];const u=new ki;r.extensions&&Ai(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(ci.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Vc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h){o.push(h);const u=new Pe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bc(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),d.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let v=0,y=u.length;v<y;v++){const b=u[v],S=f[v],A=g[v],T=_[v],P=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const M=n._createAnimationTracks(b,S,A,T,P);if(M)for(let x=0;x<M.length;x++)p.push(M[x])}return new np(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],h=l[1],u=l[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,iy)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new kh:l.length>1?d=new ki:l.length===1?d=l[0]:d=new dt,d!==l[0])for(let h=0,u=l.length;h<u;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=a),Wn(d,r),r.extensions&&Ai(n,d,r),r.matrix!==void 0){const h=new Pe;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new ki;n.name&&(r.name=i.createUniqueName(n.name)),Wn(r,n),n.extensions&&Ai(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)r.add(c[d]);const l=d=>{const h=new Map;for(const[u,f]of i.associations)(u instanceof In||u instanceof Pt)&&h.set(u,f);return d.traverse(u=>{const f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];si[r.path]===si.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(si[r.path]){case si.weights:l=Rs;break;case si.rotation:l=Ps;break;case si.position:case si.scale:l=Cs;break;default:switch(n.itemSize){case 1:l=Rs;break;case 2:case 3:default:l=Cs;break}break}const d=i.interpolation!==void 0?Zv[i.interpolation]:ar,h=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+si[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=bc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ps?Yv:Yh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ry(s,e,t){const n=e.attributes,i=new Ve;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){const d=bc(vs[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new C,c=new C;for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=bc(vs[u.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Dn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function kd(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=gc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Xe.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Wn(s,e),ry(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Qv(s,e.targets,t):s})}var ay=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var b=p.charCodeAt(y);v[y]=b>96?b-97:b>64?b-39:b+4}for(var S=0,y=0;y<p.length;++y)v[S++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,S)}function c(p,v,y,b,S,A){var T=r.exports.sbrk,P=y+3&-4,M=T(P*b),x=T(S.length),R=new Uint8Array(r.exports.memory.buffer);R.set(S,x);var D=p(M,y,b,x,S.length);if(D==0&&A&&A(M,P,b),v.set(R.subarray(M,M+y*b)),T(M-T(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var b=y.data;v.pending-=b.count,v.requests[b.id][b.action](b.value),delete v.requests[b.id]},v}function g(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),b=URL.createObjectURL(y),S=0;S<p;++S)h[S]=f(b);URL.revokeObjectURL(b)}function _(p,v,y,b,S){for(var A=h[0],T=1;T<h.length;++T)h[T].pending<A.pending&&(A=h[T]);return new Promise(function(P,M){var x=new Uint8Array(y),R=u++;A.pending+=p,A.requests[R]={resolve:P,reject:M},A.object.postMessage({id:R,count:p,size:v,source:x,mode:b,filter:S},[x.buffer])})}function m(p){a.then(function(){var v=p.data;try{var y=new Uint8Array(v.count*v.size);c(r.exports[v.mode],y,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(b){self.postMessage({id:v.id,count:v.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,y,b,S){c(r.exports.meshopt_decodeVertexBuffer,p,v,y,b,r.exports[l[S]])},decodeIndexBuffer:function(p,v,y,b){c(r.exports.meshopt_decodeIndexBuffer,p,v,y,b)},decodeIndexSequence:function(p,v,y,b){c(r.exports.meshopt_decodeIndexSequence,p,v,y,b)},decodeGltfBuffer:function(p,v,y,b,S,A){c(r.exports[d[S]],p,v,y,b,r.exports[l[A]])},decodeGltfBufferAsync:function(p,v,y,b,S){return h.length>0?_(p,v,y,d[b],l[S]):a.then(function(){var A=new Uint8Array(p*v);return c(r.exports[d[b]],A,p,v,y,r.exports[l[S]]),A})}}})();class oy extends Dh{constructor(){super();const e=new Is;e.deleteAttribute("uv");const t=new gi({side:Bt}),n=new gi,i=new Gh(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new nt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new nt(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new nt(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new nt(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new nt(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const d=new nt(e,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const h=new nt(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const u=new nt(e,es(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new nt(e,es(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new nt(e,es(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new nt(e,es(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new nt(e,es(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new nt(e,es(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function es(s){const e=new di;return e.color.setScalar(s),e}const _c=[{id:"diag_ne",labelKey:"cam_diag_ne",group:"overview",positionIfc:[15,36,38],targetIfc:[38,-21,3],fov:45},{id:"top",labelKey:"cam_top",group:"overview",positionIfc:[38,-21.2,92],targetIfc:[38,-21,0],fov:42},{id:"diag_sw",labelKey:"cam_diag_sw",group:"overview",positionIfc:[62,-76,38],targetIfc:[38,-21,3],fov:45},{id:"facade_north",labelKey:"cam_facade_north",group:"facades",positionIfc:[50,-27,4.5],targetIfc:[17.5,-10.5,5.5],fov:52},{id:"facade_south",labelKey:"cam_facade_south",group:"facades",positionIfc:[25,-14.5,4.5],targetIfc:[58,-31,5],fov:52},{id:"facade_west",labelKey:"cam_facade_west",group:"facades",positionIfc:[46.5,-5,4.5],targetIfc:[24.5,-45.5,4.5],fov:50},{id:"facade_east",labelKey:"cam_facade_east",group:"facades",positionIfc:[29.5,-36.5,4.5],targetIfc:[51.5,4.5,4.5],fov:50},{id:"eye_porphyry",labelKey:"cam_eye_porphyry",group:"eyelevel",positionIfc:[55.2,-29.6,-.25],targetIfc:[22,-12.8,3.4],fov:56},{id:"eye_portico",labelKey:"cam_eye_portico",group:"eyelevel",positionIfc:[14.4,-23.4,-.05],targetIfc:[9.4,-34.2,3.2],fov:58},{id:"detail_mainportal",labelKey:"cam_detail_mainportal",group:"details",positionIfc:[33.4,-18.5,3.6],targetIfc:[16.7,-9.95,5.5],fov:52},{id:"detail_fountain",labelKey:"cam_detail_fountain",group:"details",positionIfc:[44.8,-14.5,.35],targetIfc:[37.92,-20.68,-.68],fov:38},{id:"detail_dome05",labelKey:"cam_detail_dome05",group:"details",positionIfc:[22.8,-13,2.2],targetIfc:[19.6,-11.4,13.8],fov:60},{id:"detail_c08_pilot",labelKey:"cam_detail_c08_pilot",group:"details",positionIfc:[37.2,-9.8,2.1],targetIfc:[27.84,-4.6,2.05],fov:44}],cy=64.1,Nd=cy*Math.PI/180;function Nt(s){return new C(s[0],s[2],-s[1])}function xn(s){return[s.x,-s.z,s.y]}function ly(s,e,t){const n=Math.cos(Nd),i=Math.sin(Nd),r=s*n+e*i,a=-s*i+e*n;return[r,a,t]}const Zh=0,dy=1,hy=2,Ud=2,fo=1.25,Fd=1,tn=32,vt=tn/4,Jh=65535,fa=Math.pow(2,-24),qc=Symbol("SKIP_GENERATION"),Qh={strategy:Zh,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[qc]:!1};function pt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function vc(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){const i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function Bd(s,e,t){for(let n=0;n<3;n++){const i=e[s+2*n],r=e[s+2*n+1],a=i-r,o=i+r;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function po(s){const e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}function gt(s,e){return e[s+15]===Jh}function wt(s,e){return e[s+6]}function Ft(s,e){return e[s+14]}function xt(s){return s+vt}function Mt(s,e){const t=e[s+6];return s+t*vt}function Kc(s,e){return e[s+7]}function mo(s,e,t,n,i){let r=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,d=-1/0,h=1/0,u=1/0,f=1/0,g=-1/0,_=-1/0,m=-1/0;const p=s.offset||0;for(let v=(e-p)*6,y=(e+t-p)*6;v<y;v+=6){const b=s[v+0],S=s[v+1],A=b-S,T=b+S;A<r&&(r=A),T>c&&(c=T),b<h&&(h=b),b>g&&(g=b);const P=s[v+2],M=s[v+3],x=P-M,R=P+M;x<a&&(a=x),R>l&&(l=R),P<u&&(u=P),P>_&&(_=P);const D=s[v+4],I=s[v+5],k=D-I,z=D+I;k<o&&(o=k),z>d&&(d=z),D<f&&(f=D),D>m&&(m=D)}n[0]=r,n[1]=a,n[2]=o,n[3]=c,n[4]=l,n[5]=d,i[0]=h,i[1]=u,i[2]=f,i[3]=g,i[4]=_,i[5]=m}const Rn=8,Yc=8,go=new Int32Array(Rn),wn=new Float32Array(Rn*6),ts=new Float32Array(Rn*6),vn=new Float32Array(6),Wr=new Float32Array(6),ri=new Int32Array(Yc),Od=new Float32Array(Yc*6);function uy(s,e,t,n){for(let i=0;i<3;i++){const r=e[s+2*i],a=e[s+2*i+1],o=r-a,c=r+a;o<t[n+i]&&(t[n+i]=o),c>t[n+i+3]&&(t[n+i+3]=c)}}function zd(s,e){const t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function fy(s,e,t,n,i,r){let a=-1,o=0;if(r===Zh)a=vc(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(r===dy)a=vc(s),a!==-1&&(o=py(t,n,i,a));else if(r===hy){const c=po(s);let l=fo*i;const d=t.offset||0,h=(n-d)*6,u=(n+i-d)*6;for(let f=0;f<3;f++){const g=e[f],p=(e[f+3]-g)/Rn;if(i<Yc){for(let v=0;v<i;v++){const y=h+v*6,b=t[y+2*f];let S=v;for(;S>0&&t[ri[S-1]+2*f]>b;)ri[S]=ri[S-1],S--;ri[S]=y}for(let v=0;v<3;v++)vn[v]=1/0,vn[v+3]=-1/0,Wr[v]=1/0,Wr[v+3]=-1/0;for(let v=i-1;v>=0;v--)Bd(ri[v],t,Wr),Od.set(Wr,v*6);for(let v=0;v<i-1;v++){Bd(ri[v],t,vn);const y=t[ri[v+1]+2*f];if(t[ri[v]+2*f]===y)continue;const b=v+1,S=i-b,A=po(vn)/c,T=zd(Od,b*6)/c,P=Fd+fo*(A*b+T*S);P<l&&(a=f,l=P,o=y)}}else{for(let b=0;b<Rn;b++){go[b]=0;for(let S=0;S<3;S++)wn[b*6+S]=1/0,wn[b*6+S+3]=-1/0}for(let b=h;b<u;b+=6){let T=~~((t[b+2*f]-g)/p);T>=Rn&&(T=Rn-1),go[T]++,uy(b,t,wn,T*6)}const v=(Rn-1)*6;for(let b=0;b<6;b++)ts[v+b]=wn[v+b];for(let b=Rn-2;b>=0;b--){const S=b*6,A=S+6;for(let T=0;T<3;T++)ts[S+T]=Math.min(wn[S+T],ts[A+T]),ts[S+T+3]=Math.max(wn[S+T+3],ts[A+T+3])}let y=0;for(let b=0;b<Rn-1;b++){const S=b*6,A=go[b];if(A!==0)for(let R=0;R<3;R++)y===0?(vn[R]=wn[S+R],vn[R+3]=wn[S+R+3]):(vn[R]=Math.min(vn[R],wn[S+R]),vn[R+3]=Math.max(vn[R+3],wn[S+R+3]));y+=A;let T=0,P=0;y!==0&&(T=po(vn)/c);const M=i-y;M!==0&&(P=zd(ts,S+6)/c);const x=Fd+fo*(T*y+P*M);x<l&&(a=f,l=x,o=g+p+b*p)}}}}else typeof r=="function"?{axis:a,pos:o}=r(s,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function py(s,e,t,n){let i=0;const r=s.offset;for(let a=e,o=e+t;a<o;a++)i+=s[(a-r)*6+n*2];return i/t}function my(s,e,t,n,i,r){let a=n,o=n+i-1;const c=r.pos,l=r.axis*2,d=t.offset||0;for(;;){for(;a<=o&&t[(a-d)*6+l]<c;)a++;for(;a<=o&&t[(o-d)*6+l]>=c;)o--;if(a<o){for(let h=0;h<e;h++){let u=s[a*e+h];s[a*e+h]=s[o*e+h],s[o*e+h]=u}for(let h=0;h<6;h++){const u=a-d,f=o-d,g=t[u*6+h];t[u*6+h]=t[f*6+h],t[f*6+h]=g}a++,o--}else return a}}const gy=Math.pow(2,32),ns=new Float32Array(6),$r=new Float32Array(6);function by(s,e,t,n,i,r){const{maxDepth:a,verbose:o,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:d,onProgress:h,useSharedArrayBuffer:u=!1}=i,f=s.primitiveBuffer,g=s.primitiveBufferStride,_=u?SharedArrayBuffer:ArrayBuffer,m=new _(tn*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(m),v=new Uint32Array(m),y=new Uint16Array(m);let b=0,S=!1;return mo(e,t,n,ns,$r),P(t,n,0),m.slice(0,b*tn);function A(M){h&&h((M-r.offset)/r.count)}function T(M,x,R){const D=M*2;v[M+6]=x,y[D+14]=R,y[D+15]=Jh,A(x+R)}function P(M,x,R){const D=b++,I=D*vt;p.set(ns,I),!S&&R>=a&&(S=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));const k=x>l;if(x<=c&&!k||R>=a){T(I,M,x);return}const z=fy(ns,$r,e,M,x,d);let G=z.axis===-1?-1:my(f,g,e,M,x,z);if(z.axis===-1||G===M||G===M+x){if(!k){T(I,M,x);return}z.axis=Math.max(0,vc(ns)),G=M+Math.max(1,Math.floor(x/2))}v[I+7]=z.axis;const j=G-M;mo(e,M,j,ns,$r),P(M,j,R+1);const H=b-D;if(H>gy)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");v[I+6]=H;const ne=x-j;mo(e,G,ne,ns,$r),P(G,ne,R+1)}}function _y(s,e){const t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,a),s._roots=t.map(o=>by(s,a,o.offset,o.count,e,r))}class Zc{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}class vy{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const e=[];let t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}}const st=new vy;let ui,ps;const is=[],jr=new Zc(()=>new Ve);function yy(s,e,t,n,i,r){ui=jr.getPrimitive(),ps=jr.getPrimitive(),is.push(ui,ps),st.setBuffer(s._roots[e]);const a=yc(0,s.geometry,t,n,i,r);st.clearBuffer(),jr.releasePrimitive(ui),jr.releasePrimitive(ps),is.pop(),is.pop();const o=is.length;return o>0&&(ps=is[o-1],ui=is[o-2]),a}function yc(s,e,t,n,i=null,r=0,a=0){const{float32Array:o,uint16Array:c,uint32Array:l}=st;let d=s*2;if(gt(d,c)){const g=wt(s,l),_=Ft(d,c);return pt(s,o,ui),n(g,_,!1,a,r+s/vt,ui)}else{let D=function(k){const{uint16Array:z,uint32Array:G}=st;let j=k*2;for(;!gt(j,z);)k=xt(k),j=k*2;return wt(k,G)},I=function(k){const{uint16Array:z,uint32Array:G}=st;let j=k*2;for(;!gt(j,z);)k=Mt(k,G),j=k*2;return wt(k,G)+Ft(j,z)};var u=D,f=I;const g=xt(s),_=Mt(s,l);let m=g,p=_,v,y,b,S;if(i&&(b=ui,S=ps,pt(m,o,b),pt(p,o,S),v=i(b),y=i(S),y<v)){m=_,p=g;const k=v;v=y,y=k,b=S}b||(b=ui,pt(m,o,b));const A=gt(m*2,c),T=t(b,A,v,a+1,r+m/vt);let P;if(T===Ud){const k=D(m),G=I(m)-k;P=n(k,G,!0,a+1,r+m/vt,b)}else P=T&&yc(m,e,t,n,i,r,a+1);if(P)return!0;S=ps,pt(p,o,S);const M=gt(p*2,c),x=t(S,M,y,a+1,r+p/vt);let R;if(x===Ud){const k=D(p),G=I(p)-k;R=n(k,G,!0,a+1,r+p/vt,S)}else R=x&&yc(p,e,t,n,i,r,a+1);return!!R}}const ir=new st.constructor,va=new st.constructor,ai=new Zc(()=>new Ve),ss=new Ve,rs=new Ve,bo=new Ve,_o=new Ve;let vo=!1;function xy(s,e,t,n){if(vo)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");vo=!0;const i=s._roots,r=e._roots;let a,o=0,c=0;const l=new Pe().copy(t).invert();for(let d=0,h=i.length;d<h;d++){ir.setBuffer(i[d]),c=0;const u=ai.getPrimitive();pt(0,ir.float32Array,u),u.applyMatrix4(l);for(let f=0,g=r.length;f<g&&(va.setBuffer(r[f]),a=yn(0,0,t,l,n,o,c,0,0,u),va.clearBuffer(),c+=r[f].byteLength/tn,!a);f++);if(ai.releasePrimitive(u),ir.clearBuffer(),o+=i[d].byteLength/tn,a)break}return vo=!1,a}function yn(s,e,t,n,i,r=0,a=0,o=0,c=0,l=null,d=!1){let h,u;d?(h=va,u=ir):(h=ir,u=va);const f=h.float32Array,g=h.uint32Array,_=h.uint16Array,m=u.float32Array,p=u.uint32Array,v=u.uint16Array,y=s*2,b=e*2,S=gt(y,_),A=gt(b,v);let T=!1;if(A&&S)d?T=i(wt(e,p),Ft(e*2,v),wt(s,g),Ft(s*2,_),c,a+e/vt,o,r+s/vt):T=i(wt(s,g),Ft(s*2,_),wt(e,p),Ft(e*2,v),o,r+s/vt,c,a+e/vt);else if(A){const P=ai.getPrimitive();pt(e,m,P),P.applyMatrix4(t);const M=xt(s),x=Mt(s,g);pt(M,f,ss),pt(x,f,rs);const R=P.intersectsBox(ss),D=P.intersectsBox(rs);T=R&&yn(e,M,n,t,i,a,r,c,o+1,P,!d)||D&&yn(e,x,n,t,i,a,r,c,o+1,P,!d),ai.releasePrimitive(P)}else{const P=xt(e),M=Mt(e,p);pt(P,m,bo),pt(M,m,_o);const x=l.intersectsBox(bo),R=l.intersectsBox(_o);if(x&&R)T=yn(s,P,t,n,i,r,a,o,c+1,l,d)||yn(s,M,t,n,i,r,a,o,c+1,l,d);else if(x)if(S)T=yn(s,P,t,n,i,r,a,o,c+1,l,d);else{const D=ai.getPrimitive();D.copy(bo).applyMatrix4(t);const I=xt(s),k=Mt(s,g);pt(I,f,ss),pt(k,f,rs);const z=D.intersectsBox(ss),G=D.intersectsBox(rs);T=z&&yn(P,I,n,t,i,a,r,c,o+1,D,!d)||G&&yn(P,k,n,t,i,a,r,c,o+1,D,!d),ai.releasePrimitive(D)}else if(R)if(S)T=yn(s,M,t,n,i,r,a,o,c+1,l,d);else{const D=ai.getPrimitive();D.copy(_o).applyMatrix4(t);const I=xt(s),k=Mt(s,g);pt(I,f,ss),pt(k,f,rs);const z=D.intersectsBox(ss),G=D.intersectsBox(rs);T=z&&yn(M,I,n,t,i,a,r,c,o+1,D,!d)||G&&yn(M,k,n,t,i,a,r,c,o+1,D,!d),ai.releasePrimitive(D)}}return T}const yo=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=s=r._roots[a],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let a=r*2;for(;!gt(a,t);)r=xt(r),a=r*2;return wt(r,e)},this.getRangeEnd=r=>{let a=r*2;for(;!gt(a,t);)r=Mt(r,e),a=r*2;return wt(r,e)+Ft(a,t)};const i=(r,a,o)=>{const c=a*2,l=gt(c,t);if(!r(o,l,a)&&!l){const h=xt(a),u=Mt(a,e);i(r,h,o+1),i(r,u,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,c)=>{if(o){const l=c*2,d=e[c+6],h=t[l+14];return r(a,o,new Float32Array(s,c*4,6),d,h)}else{const l=Kc(c,e);return r(a,o,new Float32Array(s,c*4,6),l)}})}}},My="0.10.0",Hd=new Ve,as=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=My);class Sy{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Qh,...e},_y(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,a=1/0,o=1/0,c=-1/0,l=-1/0,d=-1/0;for(let h=e,u=e+t;h<u;h++){this.writePrimitiveBounds(h,as,0);const[f,g,_,m,p,v]=as;f<r&&(r=f),m>c&&(c=m),g<a&&(a=g),p>l&&(l=p),_<o&&(o=_),v>d&&(d=v)}return n[i+0]=r,n[i+1]=a,n[i+2]=o,n[i+3]=c,n[i+4]=l,n[i+5]=d,n}computePrimitiveBounds(e,t,n){const i=n.offset||0;for(let r=e,a=e+t;r<a;r++){this.writePrimitiveBounds(r,as,0);const[o,c,l,d,h,u]=as,f=(o+d)/2,g=(c+h)/2,_=(l+u)/2,m=(d-o)/2,p=(h-c)/2,v=(u-l)/2,y=(r-i)*6;n[y+0]=f,n[y+1]=m+(Math.abs(f)+m)*fa,n[y+2]=g,n[y+3]=p+(Math.abs(g)+p)*fa,n[y+4]=_,n[y+5]=v+(Math.abs(_)+v)*fa}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){const n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{const n=this._roots;for(let i=0;i<n.length;i++){const r=n[i],a=new Uint32Array(r),o=new Uint16Array(r),c=r.byteLength/tn;for(let l=0;l<c;l++){const d=vt*l,h=2*d;gt(h,o)&&(a[d+6]+=e)}}}}traverse(e,t=0){yo.setBVH(this,t),yo.traverse(e),yo.reset()}refit(){const e=this._roots;for(let t=0,n=e.length;t<n;t++){const i=e[t],r=new Uint32Array(i),a=new Uint16Array(i),o=new Float32Array(i),c=i.byteLength/tn;for(let l=c-1;l>=0;l--){const d=l*vt,h=d*2;if(gt(h,a)){const f=wt(d,r),g=Ft(h,a);this.writePrimitiveRangeBounds(f,g,as,0),o.set(as,d)}else{const f=xt(d),g=Mt(d,r);for(let _=0;_<3;_++){const m=o[f+_],p=o[f+_+3],v=o[g+_],y=o[g+_+3];o[d+_]=m<v?m:v,o[d+_+3]=p>y?p:y}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{pt(0,new Float32Array(n),Hd),e.union(Hd)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=e;if(i&&r){const h=i;i=(u,f,g,_,m)=>h(u,f,g,_,m)?!0:o(u,f,this,r,g,_,a)}else i||(r?i=(h,u,f,g)=>o(h,u,this,r,f,g,a):i=(h,u,f)=>f);let c=!1,l=0;const d=this._roots;for(let h=0,u=d.length;h<u;h++){const f=d[h];if(c=yy(this,h,n,i,t,l),c)break;l+=f.byteLength/tn}return c}bvhcast(e,t,n){let{intersectsRanges:i}=n;return xy(this,e,t,i)}}function Ty(){return typeof SharedArrayBuffer<"u"}function Jc(s){return s.index?s.index.count:s.attributes.position.count}function Ea(s){return Jc(s)/3}function Ey(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function Ay(s,e){if(!s.index){const t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Ey(t,n);s.setIndex(new mt(i,1));for(let r=0;r<t;r++)i[r]=r}}function wy(s,e,t){const n=Jc(s)/t,i=e||s.drawRange,r=i.start/t,a=(i.start+i.count)/t,o=Math.max(0,r),c=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(c)}}function Ry(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Gd(s,e,t){const n=wy(s,e,t),i=Ry(s,t);if(!i.length)return[n];const r=[],a=n.offset,o=n.offset+n.count,c=Jc(s)/t,l=[];for(const u of i){const{offset:f,count:g}=u,_=f,m=isFinite(g)?g:c-f,p=f+m;_<o&&p>a&&(l.push({pos:Math.max(a,_),isStart:!0}),l.push({pos:Math.min(o,p),isStart:!1}))}l.sort((u,f)=>u.pos!==f.pos?u.pos-f.pos:u.type==="end"?-1:1);let d=0,h=null;for(const u of l){const f=u.pos;d!==0&&f!==h&&r.push({offset:h,count:f-h}),d+=u.isStart?1:-1,h=f}return r}function Py(s,e){const t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((l,d)=>l+d.count,0),r=n?4:2,a=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),o=n?new Uint32Array(a):new Uint16Array(a);let c=0;for(let l=0;l<s.length;l++){const{offset:d,count:h}=s[l];for(let u=0;u<h;u++)o[c+u]=d+u;c+=h}return o}class Cy extends Sy{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!Ty())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Qh,...t},t[qc]||this.init(t)}init(e){const{geometry:t,primitiveStride:n}=this;if(e.indirect){const i=Gd(t,e.range,n),r=Py(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else Ay(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ve))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Gd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class Zn{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,a=e.length;r<a;r++){const c=e[r][t];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,a=t.length;r<a;r++){const o=t[r],c=e.dot(o);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}}Zn.prototype.setFromBox=(function(){const s=new C;return function(t,n){const i=n.min,r=n.max;let a=1/0,o=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let d=0;d<=1;d++){s.x=i.x*c+r.x*(1-c),s.y=i.y*l+r.y*(1-l),s.z=i.z*d+r.z*(1-d);const h=t.dot(s);a=Math.min(h,a),o=Math.max(h,o)}this.min=a,this.max=o}})();const Iy=(function(){const s=new C,e=new C,t=new C;return function(i,r,a){const o=i.start,c=s,l=r.start,d=e;t.subVectors(o,l),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);const h=t.dot(d),u=d.dot(c),f=d.dot(d),g=t.dot(c),m=c.dot(c)*f-u*u;let p,v;m!==0?p=(h*u-g*f)/m:p=0,v=(h+p*u)/f,a.x=p,a.y=v}})(),Qc=(function(){const s=new Me,e=new C,t=new C;return function(i,r,a,o){Iy(i,r,s);let c=s.x,l=s.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,a),r.at(l,o);return}else if(c>=0&&c<=1){l<0?r.at(0,o):r.at(1,o),i.closestPointToPoint(o,!0,a);return}else if(l>=0&&l<=1){c<0?i.at(0,a):i.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let d;c<0?d=i.start:d=i.end;let h;l<0?h=r.start:h=r.end;const u=e,f=t;if(i.closestPointToPoint(h,!0,e),r.closestPointToPoint(d,!0,t),u.distanceToSquared(h)<=f.distanceToSquared(d)){a.copy(u),o.copy(h);return}else{a.copy(d),o.copy(f);return}}}})(),Ly=(function(){const s=new C,e=new C,t=new Pn,n=new Yn;return function(r,a){const{radius:o,center:c}=r,{a:l,b:d,c:h}=a;if(n.start=l,n.end=d,n.closestPointToPoint(c,!0,s).distanceTo(c)<=o||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=o)||(n.start=d,n.end=h,n.closestPointToPoint(c,!0,s).distanceTo(c)<=o))return!0;const _=a.getPlane(t);if(Math.abs(_.distanceToPoint(c))<=o){const p=_.projectPoint(c,e);if(a.containsPoint(p))return!0}return!1}})(),Dy=["x","y","z"],$n=1e-15,Vd=$n*$n;function on(s){return Math.abs(s)<$n}class An extends It{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new C),this.satBounds=new Array(4).fill().map(()=>new Zn),this.points=[this.a,this.b,this.c],this.plane=new Pn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Yn,this.needsUpdate=!0}intersectsSphere(e){return Ly(e,this)}update(){const e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,a=this.satBounds,o=r[0],c=a[0];this.getNormal(o),c.setFromPoints(o,i);const l=r[1],d=a[1];l.subVectors(e,t),d.setFromPoints(l,i);const h=r[2],u=a[2];h.subVectors(t,n),u.setFromPoints(h,i);const f=r[3],g=a[3];f.subVectors(n,e),g.setFromPoints(f,i);const _=l.length(),m=h.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<$n?m<$n||p<$n?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<$n?p<$n?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):p<$n&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}}An.prototype.closestPointToSegment=(function(){const s=new C,e=new C,t=new Yn;return function(i,r=null,a=null){this.needsUpdate&&this.update();const{start:o,end:c}=i,l=this.points;let d,h=1/0;const u=this.plane.distanceToPoint(o),f=this.plane.distanceToPoint(c);if(u*f<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),a&&a.copy(s),0;for(let g=0;g<3;g++){const _=(g+1)%3;t.start.copy(l[g]),t.end.copy(l[_]),Qc(t,i,s,e),d=s.distanceToSquared(e),d<h&&(h=d,r&&r.copy(s),a&&a.copy(e))}return this.closestPointToPoint(o,s),d=o.distanceToSquared(s),d<h&&(h=d,r&&r.copy(s),a&&a.copy(o)),this.closestPointToPoint(c,s),d=c.distanceToSquared(s),d<h&&(h=d,r&&r.copy(s),a&&a.copy(c)),Math.sqrt(h)}})();An.prototype.intersectsTriangle=(function(){const s=new An,e=new Zn,t=new Zn,n=new C,i=new C,r=new C,a=new C,o=new Yn,c=new Yn,l=new C,d=new Me,h=new Me;function u(y,b,S,A){const T=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?T.copy(y.plane.normal):T.copy(b.plane.normal);const P=y.satBounds,M=y.satAxes;for(let D=1;D<4;D++){const I=P[D],k=M[D];if(e.setFromPoints(k,b.points),I.isSeparated(e)||(a.copy(T).cross(k),e.setFromPoints(a,y.points),t.setFromPoints(a,b.points),e.isSeparated(t)))return!1}const x=b.satBounds,R=b.satAxes;for(let D=1;D<4;D++){const I=x[D],k=R[D];if(e.setFromPoints(k,y.points),I.isSeparated(e)||(a.crossVectors(T,k),e.setFromPoints(a,y.points),t.setFromPoints(a,b.points),e.isSeparated(t)))return!1}return S&&(A||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function f(y,b,S,A,T,P,M,x,R,D,I){let k=M/(M-x);D.x=A+(T-A)*k,I.start.subVectors(b,y).multiplyScalar(k).add(y),k=M/(M-R),D.y=A+(P-A)*k,I.end.subVectors(S,y).multiplyScalar(k).add(y)}function g(y,b,S,A,T,P,M,x,R,D,I){if(T>0)f(y.c,y.a,y.b,A,b,S,R,M,x,D,I);else if(P>0)f(y.b,y.a,y.c,S,b,A,x,M,R,D,I);else if(x*R>0||M!=0)f(y.a,y.b,y.c,b,S,A,M,x,R,D,I);else if(x!=0)f(y.b,y.a,y.c,S,b,A,x,M,R,D,I);else if(R!=0)f(y.c,y.a,y.b,A,b,S,R,M,x,D,I);else return!0;return!1}function _(y,b,S,A){const T=b.degenerateSegment,P=y.plane.distanceToPoint(T.start),M=y.plane.distanceToPoint(T.end);return on(P)?on(M)?u(y,b,S,A):(S&&(S.start.copy(T.start),S.end.copy(T.start)),y.containsPoint(T.start)):on(M)?(S&&(S.start.copy(T.end),S.end.copy(T.end)),y.containsPoint(T.end)):y.plane.intersectLine(T,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),y.containsPoint(n)):!1}function m(y,b,S){const A=b.a;return on(y.plane.distanceToPoint(A))&&y.containsPoint(A)?(S&&(S.start.copy(A),S.end.copy(A)),!0):!1}function p(y,b,S){const A=y.degenerateSegment,T=b.a;return A.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<Vd?(S&&(S.start.copy(T),S.end.copy(T)),!0):!1}function v(y,b,S,A){if(y.isDegenerateIntoSegment)if(b.isDegenerateIntoSegment){const T=y.degenerateSegment,P=b.degenerateSegment,M=i,x=r;T.delta(M),P.delta(x);const R=n.subVectors(P.start,T.start),D=M.x*x.y-M.y*x.x;if(on(D))return!1;const I=(R.x*x.y-R.y*x.x)/D,k=-(M.x*R.y-M.y*R.x)/D;if(I<0||I>1||k<0||k>1)return!1;const z=T.start.z+M.z*I,G=P.start.z+x.z*k;return on(z-G)?(S&&(S.start.copy(T.start).addScaledVector(M,I),S.end.copy(T.start).addScaledVector(M,I)),!0):!1}else return b.isDegenerateIntoPoint?p(y,b,S):_(b,y,S,A);else{if(y.isDegenerateIntoPoint)return b.isDegenerateIntoPoint?b.a.distanceToSquared(y.a)<Vd?(S&&(S.start.copy(y.a),S.end.copy(y.a)),!0):!1:b.isDegenerateIntoSegment?p(b,y,S):m(b,y,S);if(b.isDegenerateIntoPoint)return m(y,b,S);if(b.isDegenerateIntoSegment)return _(y,b,S,A)}}return function(b,S=null,A=!1){this.needsUpdate&&this.update(),b.isExtendedTriangle?b.needsUpdate&&b.update():(s.copy(b),s.update(),b=s);const T=v(this,b,S,A);if(T!==void 0)return T;const P=this.plane,M=b.plane;let x=M.distanceToPoint(this.a),R=M.distanceToPoint(this.b),D=M.distanceToPoint(this.c);on(x)&&(x=0),on(R)&&(R=0),on(D)&&(D=0);const I=x*R,k=x*D;if(I>0&&k>0)return!1;let z=P.distanceToPoint(b.a),G=P.distanceToPoint(b.b),j=P.distanceToPoint(b.c);on(z)&&(z=0),on(G)&&(G=0),on(j)&&(j=0);const H=z*G,ne=z*j;if(H>0&&ne>0)return!1;i.copy(P.normal),r.copy(M.normal);const re=i.cross(r);let oe=0,Ee=Math.abs(re.x);const Ge=Math.abs(re.y);Ge>Ee&&(Ee=Ge,oe=1),Math.abs(re.z)>Ee&&(oe=2);const te=Dy[oe],pe=this.a[te],ae=this.b[te],U=this.c[te],K=b.a[te],ye=b.b[te],Ie=b.c[te];if(g(this,pe,ae,U,I,k,x,R,D,d,o))return u(this,b,S,A);if(g(b,K,ye,Ie,H,ne,z,G,j,h,c))return u(this,b,S,A);if(d.y<d.x){const ze=d.y;d.y=d.x,d.x=ze,l.copy(o.start),o.start.copy(o.end),o.end.copy(l)}if(h.y<h.x){const ze=h.y;h.y=h.x,h.x=ze,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return d.y<h.x||h.y<d.x?!1:(S&&(h.x>d.x?S.start.copy(c.start):S.start.copy(o.start),h.y<d.y?S.end.copy(c.end):S.end.copy(o.end)),!0)}})();An.prototype.distanceToPoint=(function(){const s=new C;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();An.prototype.distanceToTriangle=(function(){const s=new C,e=new C,t=["a","b","c"],n=new Yn,i=new Yn;return function(a,o=null,c=null){const l=o||c?n:null;if(this.intersectsTriangle(a,l,!0))return(o||c)&&(o&&l.getCenter(o),c&&l.getCenter(c)),0;let d=1/0;for(let h=0;h<3;h++){let u;const f=t[h],g=a[f];this.closestPointToPoint(g,s),u=g.distanceToSquared(s),u<d&&(d=u,o&&o.copy(s),c&&c.copy(g));const _=this[f];a.closestPointToPoint(_,s),u=_.distanceToSquared(s),u<d&&(d=u,o&&o.copy(_),c&&c.copy(s))}for(let h=0;h<3;h++){const u=t[h],f=t[(h+1)%3];n.set(this[u],this[f]);for(let g=0;g<3;g++){const _=t[g],m=t[(g+1)%3];i.set(a[_],a[m]),Qc(n,i,s,e);const p=s.distanceToSquared(e);p<d&&(d=p,o&&o.copy(s),c&&c.copy(e))}}return Math.sqrt(d)}})();class jt{constructor(e,t,n){this.isOrientedBox=!0,this.min=new C,this.max=new C,this.matrix=new Pe,this.invMatrix=new Pe,this.points=new Array(8).fill().map(()=>new C),this.satAxes=new Array(3).fill().map(()=>new C),this.satBounds=new Array(3).fill().map(()=>new Zn),this.alignedSatBounds=new Array(3).fill().map(()=>new Zn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}jt.prototype.update=(function(){return function(){const e=this.matrix,t=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let d=0;d<=1;d++)for(let h=0;h<=1;h++){const u=1*l|2*d|4*h,f=i[u];f.x=l?n.x:t.x,f.y=d?n.y:t.y,f.z=h?n.z:t.z,f.applyMatrix4(e)}const r=this.satBounds,a=this.satAxes,o=i[0];for(let l=0;l<3;l++){const d=a[l],h=r[l],u=1<<l,f=i[u];d.subVectors(o,f),h.setFromPoints(d,i)}const c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();jt.prototype.intersectsBox=(function(){const s=new Zn;return function(t){this.needsUpdate&&this.update();const n=t.min,i=t.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,o[0].isSeparated(s)||(s.min=n.y,s.max=i.y,o[1].isSeparated(s))||(s.min=n.z,s.max=i.z,o[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){const l=a[c],d=r[c];if(s.setFromBox(l,t),d.isSeparated(s))return!1}return!0}})();jt.prototype.intersectsTriangle=(function(){const s=new An,e=new Array(3),t=new Zn,n=new Zn,i=new C;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(s.copy(a),s.update(),a=s);const o=this.satBounds,c=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let u=0;u<3;u++){const f=o[u],g=c[u];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}const l=a.satBounds,d=a.satAxes,h=this.points;for(let u=0;u<3;u++){const f=l[u],g=d[u];if(t.setFromPoints(g,h),f.isSeparated(t))return!1}for(let u=0;u<3;u++){const f=c[u];for(let g=0;g<4;g++){const _=d[g];if(i.crossVectors(f,_),t.setFromPoints(i,e),n.setFromPoints(i,h),t.isSeparated(n))return!1}}return!0}})();jt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();jt.prototype.distanceToPoint=(function(){const s=new C;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();jt.prototype.distanceToBox=(function(){const s=["x","y","z"],e=new Array(12).fill().map(()=>new Yn),t=new Array(12).fill().map(()=>new Yn),n=new C,i=new C;return function(a,o=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(c||l)&&(a.getCenter(i),this.closestPointToPoint(i,n),a.clampPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;const d=o*o,h=a.min,u=a.max,f=this.points;let g=1/0;for(let m=0;m<8;m++){const p=f[m];i.copy(p).clamp(h,u);const v=p.distanceToSquared(i);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(i),v<d))return Math.sqrt(v)}let _=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){const y=(m+1)%3,b=(m+2)%3,S=p<<y|v<<b,A=1<<m|p<<y|v<<b,T=f[S],P=f[A];e[_].set(T,P);const x=s[m],R=s[y],D=s[b],I=t[_],k=I.start,z=I.end;k[x]=h[x],k[R]=p?h[R]:u[R],k[D]=v?h[D]:u[D],z[x]=u[x],z[R]=p?h[R]:u[R],z[D]=v?h[D]:u[D],_++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){i.x=m?u.x:h.x,i.y=p?u.y:h.y,i.z=v?u.z:h.z,this.closestPointToPoint(i,n);const y=i.distanceToSquared(n);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(i),y<d))return Math.sqrt(y)}for(let m=0;m<12;m++){const p=e[m];for(let v=0;v<12;v++){const y=t[v];Qc(p,y,n,i);const b=n.distanceToSquared(i);if(b<g&&(g=b,c&&c.copy(n),l&&l.copy(i),b<d))return Math.sqrt(b)}}return Math.sqrt(g)}})();class ky extends Zc{constructor(){super(()=>new An)}}const dn=new ky,js=new C,xo=new C;function Ny(s,e,t={},n=0,i=1/0){const r=n*n,a=i*i;let o=1/0,c=null;if(s.shapecast({boundsTraverseOrder:d=>(js.copy(e).clamp(d.min,d.max),js.distanceToSquared(e)),intersectsBounds:(d,h,u)=>u<o&&u<a,intersectsTriangle:(d,h)=>{d.closestPointToPoint(e,js);const u=e.distanceToSquared(js);return u<o&&(xo.copy(js),o=u,c=h),u<r}}),o===1/0)return null;const l=Math.sqrt(o);return t.point?t.point.copy(xo):t.point=xo.clone(),t.distance=l,t.faceIndex=c,t}const Xr=parseInt(lr)>=169,Uy=parseInt(lr)<=161,wi=new C,Ri=new C,Pi=new C,qr=new Me,Kr=new Me,Yr=new Me,Wd=new C,$d=new C,jd=new C,Xs=new C;function Fy(s,e,t,n,i,r,a,o){let c;if(r===Bt?c=s.intersectTriangle(n,t,e,!0,i):c=s.intersectTriangle(e,t,n,r!==Ut,i),c===null)return null;const l=s.origin.distanceTo(i);return l<a||l>o?null:{distance:l,point:i.clone()}}function Xd(s,e,t,n,i,r,a,o,c,l,d){wi.fromBufferAttribute(e,r),Ri.fromBufferAttribute(e,a),Pi.fromBufferAttribute(e,o);const h=Fy(s,wi,Ri,Pi,Xs,c,l,d);if(h){if(n){qr.fromBufferAttribute(n,r),Kr.fromBufferAttribute(n,a),Yr.fromBufferAttribute(n,o),h.uv=new Me;const f=It.getInterpolation(Xs,wi,Ri,Pi,qr,Kr,Yr,h.uv);Xr||(h.uv=f)}if(i){qr.fromBufferAttribute(i,r),Kr.fromBufferAttribute(i,a),Yr.fromBufferAttribute(i,o),h.uv1=new Me;const f=It.getInterpolation(Xs,wi,Ri,Pi,qr,Kr,Yr,h.uv1);Xr||(h.uv1=f),Uy&&(h.uv2=h.uv1)}if(t){Wd.fromBufferAttribute(t,r),$d.fromBufferAttribute(t,a),jd.fromBufferAttribute(t,o),h.normal=new C;const f=It.getInterpolation(Xs,wi,Ri,Pi,Wd,$d,jd,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),Xr||(h.normal=f)}const u={a:r,b:a,c:o,normal:new C,materialIndex:0};if(It.getNormal(wi,Ri,Pi,u.normal),h.face=u,h.faceIndex=r,Xr){const f=new C;It.getBarycoord(Xs,wi,Ri,Pi,f),h.barycoord=f}}return h}function qd(s){return s&&s.isMaterial?s.side:s}function Aa(s,e,t,n,i,r,a){const o=n*3;let c=o+0,l=o+1,d=o+2;const{index:h,groups:u}=s;s.index&&(c=h.getX(c),l=h.getX(l),d=h.getX(d));const{position:f,normal:g,uv:_,uv1:m}=s.attributes;if(Array.isArray(e)){const p=n*3;for(let v=0,y=u.length;v<y;v++){const{start:b,count:S,materialIndex:A}=u[v];if(p>=b&&p<b+S){const T=qd(e[A]),P=Xd(t,f,g,_,m,c,l,d,T,r,a);if(P)if(P.faceIndex=n,P.face.materialIndex=A,i)i.push(P);else return P}}}else{const p=qd(e),v=Xd(t,f,g,_,m,c,l,d,p,r,a);if(v)if(v.faceIndex=n,v.face.materialIndex=0,i)i.push(v);else return v}return null}function Rt(s,e,t,n){const i=s.a,r=s.b,a=s.c;let o=e,c=e+1,l=e+2;t&&(o=t.getX(o),c=t.getX(c),l=t.getX(l)),i.x=n.getX(o),i.y=n.getY(o),i.z=n.getZ(o),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),a.x=n.getX(l),a.y=n.getY(l),a.z=n.getZ(l)}function By(s,e,t,n,i,r,a,o){const{geometry:c,_indirectBuffer:l}=s;for(let d=n,h=n+i;d<h;d++)Aa(c,e,t,d,r,a,o)}function Oy(s,e,t,n,i,r,a){const{geometry:o,_indirectBuffer:c}=s;let l=1/0,d=null;for(let h=n,u=n+i;h<u;h++){let f;f=Aa(o,e,t,h,null,r,a),f&&f.distance<l&&(d=f,l=f.distance)}return d}function zy(s,e,t,n,i,r,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let d=s,h=e+s;d<h;d++){let u;if(u=d,Rt(a,u*3,c,l),a.needsUpdate=!0,n(a,u,i,r))return!0}return!1}function Hy(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let r,a,o,c,l=0;const d=s._roots;for(let u=0,f=d.length;u<f;u++)r=d[u],a=new Uint32Array(r),o=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(u,f,g=!1){const _=u*2;if(gt(_,o)){const m=wt(u,a),p=Ft(_,o);let v=1/0,y=1/0,b=1/0,S=-1/0,A=-1/0,T=-1/0;for(let P=3*m,M=3*(m+p);P<M;P++){let x=n[P];const R=i.getX(x),D=i.getY(x),I=i.getZ(x);R<v&&(v=R),R>S&&(S=R),D<y&&(y=D),D>A&&(A=D),I<b&&(b=I),I>T&&(T=I)}return c[u+0]!==v||c[u+1]!==y||c[u+2]!==b||c[u+3]!==S||c[u+4]!==A||c[u+5]!==T?(c[u+0]=v,c[u+1]=y,c[u+2]=b,c[u+3]=S,c[u+4]=A,c[u+5]=T,!0):!1}else{const m=xt(u),p=Mt(u,a);let v=g,y=!1,b=!1;if(e){if(!v){const x=m/vt+f/tn,R=p/vt+f/tn;y=e.has(x),b=e.has(R),v=!y&&!b}}else y=!0,b=!0;const S=v||y,A=v||b;let T=!1;S&&(T=h(m,f,v));let P=!1;A&&(P=h(p,f,v));const M=T||P;if(M)for(let x=0;x<3;x++){const R=m+x,D=p+x,I=c[R],k=c[R+3],z=c[D],G=c[D+3];c[u+x]=I<z?I:z,c[u+x+3]=k>G?k:G}return M}}}function fn(s,e,t,n,i){let r,a,o,c,l,d;const h=1/t.direction.x,u=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,_=t.origin.y,m=t.origin.z;let p=e[s],v=e[s+3],y=e[s+1],b=e[s+3+1],S=e[s+2],A=e[s+3+2];return h>=0?(r=(p-g)*h,a=(v-g)*h):(r=(v-g)*h,a=(p-g)*h),u>=0?(o=(y-_)*u,c=(b-_)*u):(o=(b-_)*u,c=(y-_)*u),r>c||o>a||((o>r||isNaN(r))&&(r=o),(c<a||isNaN(a))&&(a=c),f>=0?(l=(S-m)*f,d=(A-m)*f):(l=(A-m)*f,d=(S-m)*f),r>d||l>a)?!1:((l>r||r!==r)&&(r=l),(d<a||a!==a)&&(a=d),r<=i&&a>=n)}function Gy(s,e,t,n,i,r,a,o){const{geometry:c,_indirectBuffer:l}=s;for(let d=n,h=n+i;d<h;d++){let u=l?l[d]:d;Aa(c,e,t,u,r,a,o)}}function Vy(s,e,t,n,i,r,a){const{geometry:o,_indirectBuffer:c}=s;let l=1/0,d=null;for(let h=n,u=n+i;h<u;h++){let f;f=Aa(o,e,t,c?c[h]:h,null,r,a),f&&f.distance<l&&(d=f,l=f.distance)}return d}function Wy(s,e,t,n,i,r,a){const{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let d=s,h=e+s;d<h;d++){let u;if(u=t.resolveTriangleIndex(d),Rt(a,u*3,c,l),a.needsUpdate=!0,n(a,u,i,r))return!0}return!1}function $y(s,e,t,n,i,r,a){st.setBuffer(s._roots[e]),fn(0,st.float32Array,n,r,a)&&xc(0,s,t,n,i,r,a),st.clearBuffer()}function xc(s,e,t,n,i,r,a){const{float32Array:o,uint16Array:c,uint32Array:l}=st,d=s*2;if(gt(d,c)){const u=wt(s,l),f=Ft(d,c);By(e,t,n,u,f,i,r,a)}else{const u=xt(s);fn(u,o,n,r,a)&&xc(u,e,t,n,i,r,a);const f=Mt(s,l);fn(f,o,n,r,a)&&xc(f,e,t,n,i,r,a)}}const jy=["x","y","z"];function Xy(s,e,t,n,i,r){st.setBuffer(s._roots[e]);let a=null;return fn(0,st.float32Array,n,i,r)&&(a=Mc(0,s,t,n,i,r)),st.clearBuffer(),a}function Mc(s,e,t,n,i,r){const{float32Array:a,uint16Array:o,uint32Array:c}=st;let l=s*2;if(gt(l,o)){const h=wt(s,c),u=Ft(l,o);return Oy(e,t,n,h,u,i,r)}else{const h=Kc(s,c),u=jy[h],g=n.direction[u]>=0;let _,m;g?(_=xt(s),m=Mt(s,c)):(_=Mt(s,c),m=xt(s));const v=fn(_,a,n,i,r)?Mc(_,e,t,n,i,r):null;if(v){const S=v.point[u];if(g?S<=a[m+h]:S>=a[m+h+3])return v}const b=fn(m,a,n,i,r)?Mc(m,e,t,n,i,r):null;return v&&b?v.distance<=b.distance?v:b:v||b||null}}const Zr=new Ve,os=new An,cs=new An,qs=new Pe,Kd=new jt,Jr=new jt;function qy(s,e,t,n){st.setBuffer(s._roots[e]);const i=Sc(0,s,t,n);return st.clearBuffer(),i}function Sc(s,e,t,n,i=null){const{float32Array:r,uint16Array:a,uint32Array:o}=st;let c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Kd.set(t.boundingBox.min,t.boundingBox.max,n),i=Kd),gt(c,a)){const d=e.geometry,h=d.index,u=d.attributes.position,f=t.index,g=t.attributes.position,_=wt(s,o),m=Ft(c,a);if(qs.copy(n).invert(),t.boundsTree)return pt(s,r,Jr),Jr.matrix.copy(qs),Jr.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>Jr.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=_*3,b=(m+_)*3;y<b;y+=3)if(Rt(cs,y,h,u),cs.needsUpdate=!0,v.intersectsTriangle(cs))return!0;return!1}});{const p=Ea(t);for(let v=_*3,y=(m+_)*3;v<y;v+=3){Rt(os,v,h,u),os.a.applyMatrix4(qs),os.b.applyMatrix4(qs),os.c.applyMatrix4(qs),os.needsUpdate=!0;for(let b=0,S=p*3;b<S;b+=3)if(Rt(cs,b,f,g),cs.needsUpdate=!0,os.intersectsTriangle(cs))return!0}}}else{const d=xt(s),h=Mt(s,o);return pt(d,r,Zr),!!(i.intersectsBox(Zr)&&Sc(d,e,t,n,i)||(pt(h,r,Zr),i.intersectsBox(Zr)&&Sc(h,e,t,n,i)))}}const Qr=new Pe,Mo=new jt,Ks=new jt,Ky=new C,Yy=new C,Zy=new C,Jy=new C;function Qy(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Mo.set(e.boundingBox.min,e.boundingBox.max,t),Mo.needsUpdate=!0;const o=s.geometry,c=o.attributes.position,l=o.index,d=e.attributes.position,h=e.index,u=dn.getPrimitive(),f=dn.getPrimitive();let g=Ky,_=Yy,m=null,p=null;i&&(m=Zy,p=Jy);let v=1/0,y=null,b=null;return Qr.copy(t).invert(),Ks.matrix.copy(Qr),s.shapecast({boundsTraverseOrder:S=>Mo.distanceToBox(S),intersectsBounds:(S,A,T)=>T<v&&T<a?(A&&(Ks.min.copy(S.min),Ks.max.copy(S.max),Ks.needsUpdate=!0),!0):!1,intersectsRange:(S,A)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:P=>Ks.distanceToBox(P),intersectsBounds:(P,M,x)=>x<v&&x<a,intersectsRange:(P,M)=>{for(let x=P,R=P+M;x<R;x++){Rt(f,3*x,h,d),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=S,I=S+A;D<I;D++){Rt(u,3*D,l,c),u.needsUpdate=!0;const k=u.distanceToTriangle(f,g,m);if(k<v&&(_.copy(g),p&&p.copy(m),v=k,y=D,b=x),k<r)return!0}}}});{const T=Ea(e);for(let P=0,M=T;P<M;P++){Rt(f,3*P,h,d),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let x=S,R=S+A;x<R;x++){Rt(u,3*x,l,c),u.needsUpdate=!0;const D=u.distanceToTriangle(f,g,m);if(D<v&&(_.copy(g),p&&p.copy(m),v=D,y=x,b=P),D<r)return!0}}}}}),dn.releasePrimitive(u),dn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=v,n.faceIndex=y,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(Qr),_.applyMatrix4(Qr),i.distance=_.sub(i.point).length(),i.faceIndex=b),n)}function ex(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let r,a,o,c,l=0;const d=s._roots;for(let u=0,f=d.length;u<f;u++)r=d[u],a=new Uint32Array(r),o=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(u,f,g=!1){const _=u*2;if(gt(_,o)){const m=wt(u,a),p=Ft(_,o);let v=1/0,y=1/0,b=1/0,S=-1/0,A=-1/0,T=-1/0;for(let P=m,M=m+p;P<M;P++){const x=3*s.resolveTriangleIndex(P);for(let R=0;R<3;R++){let D=x+R;D=n?n[D]:D;const I=i.getX(D),k=i.getY(D),z=i.getZ(D);I<v&&(v=I),I>S&&(S=I),k<y&&(y=k),k>A&&(A=k),z<b&&(b=z),z>T&&(T=z)}}return c[u+0]!==v||c[u+1]!==y||c[u+2]!==b||c[u+3]!==S||c[u+4]!==A||c[u+5]!==T?(c[u+0]=v,c[u+1]=y,c[u+2]=b,c[u+3]=S,c[u+4]=A,c[u+5]=T,!0):!1}else{const m=xt(u),p=Mt(u,a);let v=g,y=!1,b=!1;if(e){if(!v){const x=m/vt+f/tn,R=p/vt+f/tn;y=e.has(x),b=e.has(R),v=!y&&!b}}else y=!0,b=!0;const S=v||y,A=v||b;let T=!1;S&&(T=h(m,f,v));let P=!1;A&&(P=h(p,f,v));const M=T||P;if(M)for(let x=0;x<3;x++){const R=m+x,D=p+x,I=c[R],k=c[R+3],z=c[D],G=c[D+3];c[u+x]=I<z?I:z,c[u+x+3]=k>G?k:G}return M}}}function tx(s,e,t,n,i,r,a){st.setBuffer(s._roots[e]),fn(0,st.float32Array,n,r,a)&&Tc(0,s,t,n,i,r,a),st.clearBuffer()}function Tc(s,e,t,n,i,r,a){const{float32Array:o,uint16Array:c,uint32Array:l}=st,d=s*2;if(gt(d,c)){const u=wt(s,l),f=Ft(d,c);Gy(e,t,n,u,f,i,r,a)}else{const u=xt(s);fn(u,o,n,r,a)&&Tc(u,e,t,n,i,r,a);const f=Mt(s,l);fn(f,o,n,r,a)&&Tc(f,e,t,n,i,r,a)}}const nx=["x","y","z"];function ix(s,e,t,n,i,r){st.setBuffer(s._roots[e]);let a=null;return fn(0,st.float32Array,n,i,r)&&(a=Ec(0,s,t,n,i,r)),st.clearBuffer(),a}function Ec(s,e,t,n,i,r){const{float32Array:a,uint16Array:o,uint32Array:c}=st;let l=s*2;if(gt(l,o)){const h=wt(s,c),u=Ft(l,o);return Vy(e,t,n,h,u,i,r)}else{const h=Kc(s,c),u=nx[h],g=n.direction[u]>=0;let _,m;g?(_=xt(s),m=Mt(s,c)):(_=Mt(s,c),m=xt(s));const v=fn(_,a,n,i,r)?Ec(_,e,t,n,i,r):null;if(v){const S=v.point[u];if(g?S<=a[m+h]:S>=a[m+h+3])return v}const b=fn(m,a,n,i,r)?Ec(m,e,t,n,i,r):null;return v&&b?v.distance<=b.distance?v:b:v||b||null}}const ea=new Ve,ls=new An,ds=new An,Ys=new Pe,Yd=new jt,ta=new jt;function sx(s,e,t,n){st.setBuffer(s._roots[e]);const i=Ac(0,s,t,n);return st.clearBuffer(),i}function Ac(s,e,t,n,i=null){const{float32Array:r,uint16Array:a,uint32Array:o}=st;let c=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Yd.set(t.boundingBox.min,t.boundingBox.max,n),i=Yd),gt(c,a)){const d=e.geometry,h=d.index,u=d.attributes.position,f=t.index,g=t.attributes.position,_=wt(s,o),m=Ft(c,a);if(Ys.copy(n).invert(),t.boundsTree)return pt(s,r,ta),ta.matrix.copy(Ys),ta.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:v=>ta.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=_,b=m+_;y<b;y++)if(Rt(ds,3*e.resolveTriangleIndex(y),h,u),ds.needsUpdate=!0,v.intersectsTriangle(ds))return!0;return!1}});{const p=Ea(t);for(let v=_,y=m+_;v<y;v++){const b=e.resolveTriangleIndex(v);Rt(ls,3*b,h,u),ls.a.applyMatrix4(Ys),ls.b.applyMatrix4(Ys),ls.c.applyMatrix4(Ys),ls.needsUpdate=!0;for(let S=0,A=p*3;S<A;S+=3)if(Rt(ds,S,f,g),ds.needsUpdate=!0,ls.intersectsTriangle(ds))return!0}}}else{const d=xt(s),h=Mt(s,o);return pt(d,r,ea),!!(i.intersectsBox(ea)&&Ac(d,e,t,n,i)||(pt(h,r,ea),i.intersectsBox(ea)&&Ac(h,e,t,n,i)))}}const na=new Pe,So=new jt,Zs=new jt,rx=new C,ax=new C,ox=new C,cx=new C;function lx(s,e,t,n={},i={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),So.set(e.boundingBox.min,e.boundingBox.max,t),So.needsUpdate=!0;const o=s.geometry,c=o.attributes.position,l=o.index,d=e.attributes.position,h=e.index,u=dn.getPrimitive(),f=dn.getPrimitive();let g=rx,_=ax,m=null,p=null;i&&(m=ox,p=cx);let v=1/0,y=null,b=null;return na.copy(t).invert(),Zs.matrix.copy(na),s.shapecast({boundsTraverseOrder:S=>So.distanceToBox(S),intersectsBounds:(S,A,T)=>T<v&&T<a?(A&&(Zs.min.copy(S.min),Zs.max.copy(S.max),Zs.needsUpdate=!0),!0):!1,intersectsRange:(S,A)=>{if(e.boundsTree){const T=e.boundsTree;return T.shapecast({boundsTraverseOrder:P=>Zs.distanceToBox(P),intersectsBounds:(P,M,x)=>x<v&&x<a,intersectsRange:(P,M)=>{for(let x=P,R=P+M;x<R;x++){const D=T.resolveTriangleIndex(x);Rt(f,3*D,h,d),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=S,k=S+A;I<k;I++){const z=s.resolveTriangleIndex(I);Rt(u,3*z,l,c),u.needsUpdate=!0;const G=u.distanceToTriangle(f,g,m);if(G<v&&(_.copy(g),p&&p.copy(m),v=G,y=I,b=x),G<r)return!0}}}})}else{const T=Ea(e);for(let P=0,M=T;P<M;P++){Rt(f,3*P,h,d),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let x=S,R=S+A;x<R;x++){const D=s.resolveTriangleIndex(x);Rt(u,3*D,l,c),u.needsUpdate=!0;const I=u.distanceToTriangle(f,g,m);if(I<v&&(_.copy(g),p&&p.copy(m),v=I,y=x,b=P),I<r)return!0}}}}}),dn.releasePrimitive(u),dn.releasePrimitive(f),v===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=v,n.faceIndex=y,i&&(i.point?i.point.copy(p):i.point=p.clone(),i.point.applyMatrix4(na),_.applyMatrix4(na),i.distance=_.sub(i.point).length(),i.faceIndex=b),n)}function Zd(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}const ia=new jt,sa=new bi,Jd=new C,Qd=new Pe,eh=new C,To=["getX","getY","getZ"];class cr extends Cy{static serialize(e,t={}){t={cloneBuffers:!0,...t};const n=e.geometry,i=e._roots,r=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=i.map(c=>c.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=i,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};const{index:i,roots:r,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const o=new cr(t,{...n,[qc]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){const l=t.getIndex();if(l===null){const d=new mt(e.index,1,!1);t.setIndex(d)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return o;function c(l){for(let d=0;d<l.length;d++){const h=l[d],u=new Uint32Array(h),f=new Uint16Array(h);for(let g=0,_=h.byteLength/tn;g<_;g++){const m=vt*g,p=2*m;gt(p,f)||(u[m+6]=u[m+6]/vt-g)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){const i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,l=(r?r[e]:e)*3;let d=l+0,h=l+1,u=l+2;o&&(d=o[d],h=o[h],u=o[u]);for(let f=0;f<3;f++){const g=a[To[f]](d),_=a[To[f]](h),m=a[To[f]](u);let p=g;_<p&&(p=_),m<p&&(p=m);let v=g;_>v&&(v=_),m>v&&(v=m),t[n+f]=p,t[n+f+3]=v}return t}computePrimitiveBounds(e,t,n){const i=this.geometry,r=this._indirectBuffer,a=i.attributes.position,o=i.index?i.index.array:null,c=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const l=a.array,d=a.offset||0;let h=3;a.isInterleavedBufferAttribute&&(h=a.data.stride);const u=["getX","getY","getZ"],f=n.offset;for(let g=e,_=e+t;g<_;g++){const p=(r?r[g]:g)*3,v=(g-f)*6;let y=p+0,b=p+1,S=p+2;o&&(y=o[y],b=o[b],S=o[S]),c||(y=y*h+d,b=b*h+d,S=S*h+d);for(let A=0;A<3;A++){let T,P,M;c?(T=a[u[A]](y),P=a[u[A]](b),M=a[u[A]](S)):(T=l[y+A],P=l[b+A],M=l[S+A]);let x=T;P<x&&(x=P),M<x&&(x=M);let R=T;P>R&&(R=P),M>R&&(R=M);const D=(R-x)/2,I=A*2;n[v+I+0]=x+D,n[v+I+1]=D+(Math.abs(x)+D)*fa}}return n}raycastObject3D(e,t,n=[]){const{material:i}=e;if(i===void 0)return;Qd.copy(e.matrixWorld).invert(),sa.copy(t.ray).applyMatrix4(Qd),eh.setFromMatrixScale(e.matrixWorld),Jd.copy(sa.direction).multiply(eh);const r=Jd.length(),a=t.near/r,o=t.far/r;if(t.firstHitOnly===!0){let c=this.raycastFirst(sa,i,a,o);c=Zd(c,e,t),c&&n.push(c)}else{const c=this.raycast(sa,i,a,o);for(let l=0,d=c.length;l<d;l++){const h=Zd(c[l],e,t);h&&n.push(h)}}return n}refit(e=null){return(this.indirect?ex:Hy)(this,e)}raycast(e,t=En,n=0,i=1/0){const r=this._roots,a=[],o=this.indirect?tx:$y;for(let c=0,l=r.length;c<l;c++)o(this,c,t,e,a,n,i);return a}raycastFirst(e,t=En,n=0,i=1/0){const r=this._roots;let a=null;const o=this.indirect?ix:Xy;for(let c=0,l=r.length;c<l;c++){const d=o(this,c,t,e,n,i);d!=null&&(a==null||d.distance<a.distance)&&(a=d)}return a}intersectsGeometry(e,t){let n=!1;const i=this._roots,r=this.indirect?sx:qy;for(let a=0,o=i.length;a<o&&(n=r(this,a,e,t),!n);a++);return n}shapecast(e){const t=dn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Wy:zy});return dn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n;const a=dn.getPrimitive(),o=this.geometry.index,c=this.geometry.attributes.position,l=dn.getPrimitive(),d=e.geometry.index,h=e.geometry.attributes.position;if(r){if(!(e instanceof cr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const u=(f,g,_,m,p,v,y,b)=>{for(let S=_,A=_+m;S<A;S++){const T=e.resolveTriangleIndex(S);Rt(l,T*3,d,h),l.a.applyMatrix4(t),l.b.applyMatrix4(t),l.c.applyMatrix4(t),l.needsUpdate=!0;for(let P=f,M=f+g;P<M;P++){const x=this.resolveTriangleIndex(P);if(Rt(a,x*3,o,c),a.needsUpdate=!0,r(a,l,x,T,p,v,y,b))return!0}}return!1};if(i){const f=i;i=function(g,_,m,p,v,y,b,S){return f(g,_,m,p,v,y,b,S)?!0:u(g,_,m,p,v,y,b,S)}}else i=u}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return ia.set(e.min,e.max,t),ia.needsUpdate=!0,this.shapecast({intersectsBounds:n=>ia.intersectsBox(n),intersectsTriangle:n=>ia.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,a=1/0){return(this.indirect?lx:Qy)(this,e,t,n,i,r,a)}closestPointToPoint(e,t={},n=0,i=1/0){return Ny(this,e,t,n,i)}}const el=[{id:"main_entrance",label:"Ana Giriş (Dış Avlu Eşiği)",subtitle:"NorthPortal iç eşiğinden (Passage_02) avluya ve Şadırvana ilk bakış",floorElement:"Passage_02",positionIfc:[55.83,-29.69,-2.22],lookAtIfc:[19.18,-10.87,1.5]},{id:"porphyry_axis",label:"Porfir Sütunlar Arası (C18–C20)",subtitle:"Bordo porfir sütunlar arasından Şadırvan ve Son Cemaat Yeri aksı",floorElement:"Passage_02",positionIfc:[52.36,-28,-2.23],lookAtIfc:[17.83,-10.21,1.8]},{id:"courtyard_center",label:"Avlu Merkezi",subtitle:"Dört revak kanadı ve 28 kubbenin panoramik avlu görünümü",floorElement:"Ground_Courtyard",positionIfc:[39.48,-29.73,-2.24],lookAtIfc:[20.98,-11.74,2.2]},{id:"fountain_around",label:"Şadırvan Çevresi",subtitle:"Merkez Şadırvan (Fountain_01) mermer cephe ve yıldız bronz şebekeleri",floorElement:"Ground_Courtyard",positionIfc:[44.11,-16.3,-2.24],lookAtIfc:[37.93,-20.67,-.5]},{id:"son_cemaat",label:"Son Cemaat Yeri (Ana Taçkapı)",subtitle:"MainPortal mukarnas kavsara, Hasan Çelebi kitabesi ve İznik çinileri",floorElement:"Passage_01",positionIfc:[23.27,-12.52,-2.24],lookAtIfc:[17.06,-9.51,2.4]},{id:"west_portico",label:"Batı Revak Koridoru",subtitle:"Yükseltilmiş batı revak platformu ve almaşık kemer dizisi",floorElement:"Ground_Portico_06",positionIfc:[36.01,-47.17,-1.68],lookAtIfc:[11.73,-35.38,1.4]},{id:"east_portico",label:"Doğu Revak Koridoru",subtitle:"Yükseltilmiş doğu revak platformu ve sütunlu revak aksı",floorElement:"Ground_Portico_07",positionIfc:[58.29,-1.29,-1.72],lookAtIfc:[34,10.5,1.4]}],th=el[0],dx=-30.15,hx=27.45,ux=-65.55,fx=-20.15;class Qt{static EYE_HEIGHT_M=1.65;static WALK_SPEED_MPS=1.5;static PLAYER_RADIUS_M=.36;static MAX_STEP_UP_M=.65;static GRAVITY_MPS2=9.81;walkableBvh=null;obstacleBvh=null;walkableGeom=null;obstacleGeom=null;stats={walkableMeshCount:0,walkableTriangles:0,obstacleMeshCount:0,obstacleTriangles:0,buildTimeMs:0,overlaysExcluded:!0};footPos=new C;smoothEyeY=0;lastSafeFootPos=new C;velocityY=0;grounded=!0;yaw=0;pitch=0;active=!1;pointerLocked=!1;lastCollisionLabel=null;currentFloorName="Passage_02";keys=new Set;dragLooking=!1;lastDragX=0;lastDragY=0;virtualForward=0;virtualRight=0;tmpRay=new bi;tmpVecA=new C;tmpForward=new C;tmpRight=new C;tmpMove=new C;tmpSphereCenter=new C;tmpClosest={point:new C,distance:0,faceIndex:0};tmpEuler=new un(0,0,0,"YXZ");domElement;onPointerLockChange;onExitWalkRequest;boundKeyDown;boundKeyUp;boundPointerMove;boundPointerLockChange;boundBlur;constructor(e,t={}){this.domElement=e,this.onPointerLockChange=t.onPointerLockChange,this.onExitWalkRequest=t.onExitWalkRequest,this.boundKeyDown=n=>this.handleKeyDown(n),this.boundKeyUp=n=>this.handleKeyUp(n),this.boundPointerMove=n=>this.handlePointerMove(n),this.boundPointerLockChange=()=>this.handlePointerLockChange(),this.boundBlur=()=>{this.keys.clear(),this.virtualForward=0,this.virtualRight=0},window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp),window.addEventListener("pointermove",this.boundPointerMove),document.addEventListener("pointerlockchange",this.boundPointerLockChange),window.addEventListener("blur",this.boundBlur)}buildCollisionWorld(e,t){const n=performance.now();this.disposeBvh();const i=[],r=[];let a=0,o=0;for(const[c,l]of e.entries()){const d=t.getById(c);if(!d||l.userData?.is_toggleable_overlay===!0)continue;const h=d.name,u=h.toLowerCase();l.updateWorldMatrix(!0,!0);const f=new Ve().setFromObject(l),g=f.min.y,_=f.max.y,m=(h==="Ground_Courtyard"||h.startsWith("Ground_Portico_")||h.startsWith("Passage_")||h.startsWith("Courtyard_Portico_Steps_"))&&_<0,p=!m&&g<.6&&_>-1.8&&(d.category==="columns"||h==="Fountain_01"||d.category==="walls"||d.category==="doors"||d.category==="portals"&&!u.includes("vault")&&!u.includes("arch"));if(!m&&!p)continue;const v=m?i:r;let y=!1;l.updateWorldMatrix(!0,!0),l.traverse(b=>{if(!b.isMesh)return;const S=b,A=S.geometry,T=A.getAttribute("position");if(!T)return;const P=S.matrixWorld,M=A.getIndex(),x=this.tmpVecA,R=new C,D=new C,I=(k,z,G)=>{if(!m){const j=Math.min(k.y,z.y,G.y),H=Math.max(k.y,z.y,G.y);if(j>.9||H<-2.6)return}v.push(k.x,k.y,k.z,z.x,z.y,z.z,G.x,G.y,G.z)};if(M){const k=M.array;for(let z=0;z+2<k.length;z+=3)x.fromBufferAttribute(T,k[z]).applyMatrix4(P),R.fromBufferAttribute(T,k[z+1]).applyMatrix4(P),D.fromBufferAttribute(T,k[z+2]).applyMatrix4(P),I(x,R,D)}else for(let k=0;k+2<T.count;k+=3)x.fromBufferAttribute(T,k).applyMatrix4(P),R.fromBufferAttribute(T,k+1).applyMatrix4(P),D.fromBufferAttribute(T,k+2).applyMatrix4(P),I(x,R,D);y=!0}),y&&(m?a+=1:o+=1)}return i.length>=9&&(this.walkableGeom=new Ot,this.walkableGeom.setAttribute("position",new hn(i,3)),this.walkableBvh=new cr(this.walkableGeom,{targetLeafSize:12})),r.length>=9&&(this.obstacleGeom=new Ot,this.obstacleGeom.setAttribute("position",new hn(r,3)),this.obstacleBvh=new cr(this.obstacleGeom,{targetLeafSize:12})),this.stats={walkableMeshCount:a,walkableTriangles:Math.floor(i.length/9),obstacleMeshCount:o,obstacleTriangles:Math.floor(r.length/9),buildTimeMs:Math.round((performance.now()-n)*10)/10,overlaysExcluded:!0},this.teleportToStop(th),this.stats}getStats(){return{...this.stats}}setActive(e,t){this.active=e,this.keys.clear(),this.dragLooking=!1,e?t&&this.syncCamera(t):this.exitPointerLock()}isActive(){return this.active}isPointerLocked(){return this.pointerLocked}requestPointerLock(){if(this.active)try{const e=this.domElement.requestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitPointerLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}}beginDragLook(e,t){this.dragLooking=!0,this.lastDragX=e,this.lastDragY=t}endDragLook(){this.dragLooking=!1}resetToStart(e){const t=this.teleportToStop(th);return e&&this.syncCamera(e),t}teleportToStop(e,t){const n=this.safeTeleportToIfcXY(e.positionIfc[0],e.positionIfc[1],e.lookAtIfc);return n.ok&&(this.currentFloorName=e.floorElement,t&&this.syncCamera(t)),n}teleportToStopById(e,t){const n=el.find(i=>i.id===e);return n?this.teleportToStop(n,t):{ok:!1,reason:"Geçersiz gezi durağı."}}safeTeleportToIfcXY(e,t,n){const i=(o,c)=>{if(!this.isInsideCourtyardBounds(o,c))return{ok:!1};const l=o,d=-c,h=this.sampleFloorY(l,d,1.5);if(h===null)return{ok:!1};const u=new C(l,h,d);return this.hasObstacleOverlap(u,Qt.PLAYER_RADIUS_M+.04)?{ok:!1}:{ok:!0,footGlb:u,floorZ:h}};let r=i(e,t);if(!r.ok){const o=[.55,1.05];for(const c of o){for(let l=0;l<8;l++){const d=l*Math.PI/4,h=i(e+Math.cos(d)*c,t+Math.sin(d)*c);if(h.ok){r=h;break}}if(r.ok)break}}if(!r.ok||!r.footGlb)return{ok:!1,reason:"Seçilen nokta yürüyüş alanı dışında veya engel (duvar/sütun/şadırvan) içinde."};if(this.footPos.copy(r.footGlb),this.lastSafeFootPos.copy(r.footGlb),this.smoothEyeY=this.footPos.y+Qt.EYE_HEIGHT_M,this.velocityY=0,this.grounded=!0,this.lastCollisionLabel=null,this.currentFloorName=this.footPos.y>-1.95?"Revak Platformu":"Avlu / Geçit Zemini",n){const o=Nt(n),c=new C(this.footPos.x,this.smoothEyeY,this.footPos.z),l=o.sub(c).normalize();this.yaw=Math.atan2(-l.x,-l.z),this.pitch=ci.clamp(Math.asin(ci.clamp(l.y,-.99,.99)),-1.25,1.35)}return{ok:!0,positionIfc:xn(new C(this.footPos.x,this.smoothEyeY,this.footPos.z)),floorZIfc:r.floorZ}}applyManualInput(e,t,n,i){return this.stepPhysics(e,t,n),i&&this.syncCamera(i),this.getTelemetry()}setVirtualInput(e,t){this.virtualForward=e,this.virtualRight=t}update(e,t){if(!this.active)return;const n=Math.min(Math.max(e,.001),.05);let i=this.virtualForward,r=this.virtualRight;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(i+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(i-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(r+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(r-=1),this.stepPhysics(i,r,n),this.syncCamera(t)}stepPhysics(e,t,n){if(this.lastCollisionLabel=null,e!==0||t!==0){this.tmpForward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize(),this.tmpRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)).normalize(),this.tmpMove.set(0,0,0),this.tmpMove.addScaledVector(this.tmpForward,e),this.tmpMove.addScaledVector(this.tmpRight,t),this.tmpMove.lengthSq()>1e-6&&this.tmpMove.normalize().multiplyScalar(Qt.WALK_SPEED_MPS*n);const o=Math.max(1,Math.ceil(this.tmpMove.length()/.12)),c=this.tmpMove.clone().divideScalar(o);for(let l=0;l<o;l++){const d=this.footPos.clone().add(c),[h,u]=xn(d);if(!this.isInsideCourtyardBounds(h,u)){this.lastCollisionLabel="Avlu sınırı";break}this.resolveObstacleCollisions(d)&&(this.lastCollisionLabel="Mimari engel (duvar / sütun / şadırvan)");const g=this.sampleFloorY(d.x,d.z,this.footPos.y+Qt.MAX_STEP_UP_M);if(g===null){this.lastCollisionLabel="Yürünemez kenar / boşluk";break}if(g-this.footPos.y>Qt.MAX_STEP_UP_M){this.lastCollisionLabel="Yüksek basamak / engel";break}this.footPos.x=d.x,this.footPos.z=d.z}}const i=this.sampleFloorY(this.footPos.x,this.footPos.z,this.footPos.y+Qt.MAX_STEP_UP_M);if(i!==null){const o=i-this.footPos.y;o>=-.06&&o<=Qt.MAX_STEP_UP_M?(this.footPos.y=i,this.velocityY=0,this.grounded=!0):o<-.06&&(this.velocityY-=Qt.GRAVITY_MPS2*n,this.footPos.y+=this.velocityY*n,this.footPos.y<=i?(this.footPos.y=i,this.velocityY=0,this.grounded=!0):this.grounded=!1),this.lastSafeFootPos.copy(this.footPos),this.currentFloorName=this.footPos.y>-1.95?"Revak Platformu":"Avlu / Geçit Zemini"}else this.footPos.copy(this.lastSafeFootPos),this.velocityY=0,this.grounded=!0,this.lastCollisionLabel="Güvenli konuma geri alındı";const r=this.footPos.y+Qt.EYE_HEIGHT_M,a=1-Math.exp(-14*n);this.smoothEyeY=ci.lerp(this.smoothEyeY,r,a),Math.abs(this.smoothEyeY-r)<.002&&(this.smoothEyeY=r)}sampleFloorY(e,t,n){if(!this.walkableBvh)return null;this.tmpRay.origin.set(e,n,t),this.tmpRay.direction.set(0,-1,0);const i=this.walkableBvh.raycastFirst(this.tmpRay,Ut,0,4.5);return i?i.point.y:null}hasObstacleOverlap(e,t){if(!this.obstacleBvh)return!1;const n=[.68,1.15,1.52];for(const i of n){this.tmpSphereCenter.set(e.x,e.y+i,e.z);const r=this.obstacleBvh.closestPointToPoint(this.tmpSphereCenter,this.tmpClosest,0,t);if(r&&r.distance<t)return!0}return!1}resolveObstacleCollisions(e){if(!this.obstacleBvh)return!1;const t=Qt.PLAYER_RADIUS_M,n=[.68,1.15,1.52];let i=!1;for(let r=0;r<4;r++){let a=!1;for(const o of n){this.tmpSphereCenter.set(e.x,e.y+o,e.z);const c=this.obstacleBvh.closestPointToPoint(this.tmpSphereCenter,this.tmpClosest,0,t);if(c&&c.distance<t){const l=this.tmpSphereCenter.x-c.point.x,d=this.tmpSphereCenter.z-c.point.z,h=Math.hypot(l,d);if(h>1e-5){const u=t-h+.002;e.x+=l/h*u,e.z+=d/h*u,a=!0,i=!0}}}if(!a)break}return i}isInsideCourtyardBounds(e,t){const[n,i]=ly(e,t,0);return n>=dx&&n<=hx&&i>=ux&&i<=fx}syncCamera(e){e.position.set(this.footPos.x,this.smoothEyeY,this.footPos.z),this.tmpEuler.set(this.pitch,this.yaw,0,"YXZ"),e.quaternion.setFromEuler(this.tmpEuler),Math.abs(e.fov-62)>.5&&(e.fov=62,e.updateProjectionMatrix())}getLookTargetGlb(){const e=new C(0,0,-1).applyEuler(new un(this.pitch,this.yaw,0,"YXZ"));return new C(this.footPos.x,this.smoothEyeY,this.footPos.z).addScaledVector(e,10)}getTelemetry(){return{footZIfc:Math.round(this.footPos.y*1e3)/1e3,eyeZIfc:Math.round(this.smoothEyeY*1e3)/1e3,floorName:this.currentFloorName,grounded:this.grounded,pointerLocked:this.pointerLocked,speedMps:Qt.WALK_SPEED_MPS,lastCollision:this.lastCollisionLabel}}getPositionIfc(){return xn(new C(this.footPos.x,this.smoothEyeY,this.footPos.z))}handleKeyDown(e){if(!this.active)return;const t=e.target?.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)?(this.keys.add(e.code),e.preventDefault()):e.code==="Escape"&&(this.pointerLocked?this.exitPointerLock():this.onExitWalkRequest?.()))}handleKeyUp(e){this.keys.delete(e.code)}handlePointerMove(e){if(!this.active)return;const t=e.pointerType==="touch"?.0042:.0022;if(this.pointerLocked)this.yaw-=e.movementX*t,this.pitch=ci.clamp(this.pitch-e.movementY*t,-1.35,1.42);else if(this.dragLooking){const n=e.clientX-this.lastDragX,i=e.clientY-this.lastDragY;this.lastDragX=e.clientX,this.lastDragY=e.clientY,this.yaw-=n*t*1.15,this.pitch=ci.clamp(this.pitch-i*t*1.15,-1.35,1.42)}}handlePointerLockChange(){this.pointerLocked=document.pointerLockElement===this.domElement,this.onPointerLockChange?.(this.pointerLocked)}disposeBvh(){this.walkableGeom&&(this.walkableGeom.dispose(),this.walkableGeom=null),this.obstacleGeom&&(this.obstacleGeom.dispose(),this.obstacleGeom=null),this.walkableBvh=null,this.obstacleBvh=null}dispose(){window.removeEventListener("keydown",this.boundKeyDown),window.removeEventListener("keyup",this.boundKeyUp),window.removeEventListener("pointermove",this.boundPointerMove),document.removeEventListener("pointerlockchange",this.boundPointerLockChange),window.removeEventListener("blur",this.boundBlur),this.disposeBvh()}}class px{slotsById=new Map;pubIdBySubId=new Map;registerColumns(e,t){this.slotsById.clear(),this.pubIdBySubId.clear();let n=0;for(const i of Object.values(t.columns_by_id)){const r=e.get(i.pub_id);if(!r)continue;let a=null;r.traverse(d=>{!a&&d.isMesh&&(a=d)});const o=a;if(!o)continue;const c=new Ve().setFromObject(o),l={entry:i,sourceMesh:o,yMin:c.min.y,yMax:Math.max(c.max.y,c.min.y+.01),partitioned:!1,bands:[],bandById:new Map};this.slotsById.set(i.pub_id,l);for(const d of i.subcomponents)this.pubIdBySubId.set(d.semantic_id,i.pub_id);n+=1}return n}hasColumn(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}ensurePartitioned(e){if(e.partitioned)return!0;const t=e.sourceMesh;t.updateWorldMatrix(!0,!1);const n=t.geometry,i=n.getAttribute("position"),r=n.getIndex();if(!i||!r)return!1;const a=t.matrixWorld,o=new C,c=new C,l=new C,d=e.entry.subcomponents,h=d.length,u=d.map(()=>[]),f=d.map(()=>new Ve),g=Math.floor(r.count/3),_=e.yMax-e.yMin;for(let m=0;m<g;m++){const p=r.getX(m*3),v=r.getX(m*3+1),y=r.getX(m*3+2);o.fromBufferAttribute(i,p).applyMatrix4(a),c.fromBufferAttribute(i,v).applyMatrix4(a),l.fromBufferAttribute(i,y).applyMatrix4(a);const b=((o.y+c.y+l.y)/3-e.yMin)/_;let S=h-1;for(let A=0;A<h;A++){const T=d[A];if(A===0){if(b<=T.h_norm_max){S=0;break}}else if(A===h-1){S=h-1;break}else if(b>T.h_norm_min&&b<=T.h_norm_max){S=A;break}}u[S].push(p,v,y),f[S].expandByPoint(o),f[S].expandByPoint(c),f[S].expandByPoint(l)}e.bands=[],e.bandById.clear();for(let m=0;m<h;m++){const p=new Uint32Array(u[m]),v={record:d[m],indices:p,worldBox:f[m]};e.bands.push(v),e.bandById.set(d[m].semantic_id,v)}return e.partitioned=!0,!0}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=n.entry.subcomponents,r=(t.point.y-n.yMin)/(n.yMax-n.yMin);for(let c=0;c<i.length;c++){const l=i[c];if(c===0){if(r<=l.h_norm_max)return i[0]}else if(c===i.length-1){if(r>l.h_norm_min)return i[c]}else if(r>l.h_norm_min&&r<=l.h_norm_max)return i[c]}let a=i[0],o=1/0;for(const c of i){const l=(c.h_norm_min+c.h_norm_max)*.5,d=Math.abs(r-l);d<o&&(o=d,a=c)}return a}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);return i?i.worldBox.clone():null}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const r=n.sourceMesh.geometry,a=r.getAttribute("position"),o=r.getAttribute("normal");if(!a)return null;const c=new Ot;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new mt(i.indices,1));const l=new Re(i.record.highlight_color_hex||"#d48a28"),d=new gi({name:`Highlight_${e}`,color:l,emissive:l,emissiveIntensity:.72,roughness:.35,metalness:.1,transparent:!0,opacity:.46,depthWrite:!1,side:Ut,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new nt(c,d);h.name=`SubHighlight_${e}`,h.renderOrder=5,h.raycast=()=>{},n.sourceMesh.updateWorldMatrix(!0,!1),h.matrixAutoUpdate=!1,h.matrix.copy(n.sourceMesh.matrixWorld),h.matrixWorld.copy(n.sourceMesh.matrixWorld);const u=i.worldBox.clone(),f=new Sa(u,l);return f.raycast=()=>{},{mesh:h,outline:f,box:u,dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),d.dispose(),f.dispose()}}}}class mx{slotsById=new Map;pubIdBySubId=new Map;meshRoleByObj=new Map;registerPilotDomes(e,t){this.slotsById.clear(),this.pubIdBySubId.clear(),this.meshRoleByObj.clear();let n=0;for(const i of Object.values(t.pilot_domes_by_id)){const r=e.get(i.pub_id);if(!r)continue;const a=[];if(r.traverse(h=>{h.isMesh&&a.push(h)}),a.length===0)continue;let o=a[0],c=a[a.length>1?1:0];for(const h of a){const f=((Array.isArray(h.material)?h.material[0]:h.material)?.name||"").toLowerCase();f.includes("lead")?o=h:(f.includes("plaster")||f.includes("horasan")||f.includes("kalemisi"))&&(c=h)}const l=new Ve().setFromObject(o),d={entry:i,outerMesh:o,innerMesh:c,outerYMin:l.min.y,outerYMax:Math.max(l.max.y,l.min.y+.01),partitioned:!1,bandById:new Map};this.slotsById.set(i.pub_id,d),this.meshRoleByObj.set(o,{pubId:i.pub_id,slotIndex:0}),c!==o&&this.meshRoleByObj.set(c,{pubId:i.pub_id,slotIndex:1});for(const h of i.subcomponents)this.pubIdBySubId.set(h.semantic_id,i.pub_id);n+=1}return n}hasPilotDome(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=this.meshRoleByObj.get(t.object);let r=i?i.slotIndex:0;if(n.outerMesh===n.innerMesh&&t.face&&typeof t.face.materialIndex=="number"&&(r=t.face.materialIndex===1?1:0),r===1)return n.entry.subcomponents.find(l=>l.mesh_slot_index===1&&l.component_kind==="web_semantic_subcomponent")??n.entry.subcomponents[0];const a=(t.point.y-n.outerYMin)/(n.outerYMax-n.outerYMin),o=n.entry.subcomponents.find(l=>l.semantic_id.endsWith("_SEATING_ZONE")),c=n.entry.subcomponents.find(l=>l.semantic_id.endsWith("_OUTER_LEAD"));return o&&a<=n.entry.seating_max_frac+.005?o:c??n.entry.subcomponents[0]}ensurePartitioned(e){if(e.partitioned)return!0;e.bandById.clear();const t=e.outerMesh,n=e.innerMesh;t.updateWorldMatrix(!0,!1),n.updateWorldMatrix(!0,!1);const i=t.geometry,r=i.getAttribute("position"),a=i.getIndex();if(!r||!a)return!1;const o=e.entry.subcomponents.find(M=>M.semantic_id.endsWith("_SEATING_ZONE")),c=e.entry.subcomponents.find(M=>M.semantic_id.endsWith("_OUTER_LEAD")),l=e.entry.seating_max_frac||.14,d=e.outerYMax-e.outerYMin,h=[],u=[],f=new Ve,g=new Ve,_=new C,m=new C,p=new C,v=t.matrixWorld,y=Math.floor(a.count/3);for(let M=0;M<y;M++){const x=a.getX(M*3),R=a.getX(M*3+1),D=a.getX(M*3+2);_.fromBufferAttribute(r,x).applyMatrix4(v),m.fromBufferAttribute(r,R).applyMatrix4(v),p.fromBufferAttribute(r,D).applyMatrix4(v),((_.y+m.y+p.y)/3-e.outerYMin)/d<=l?(u.push(x,R,D),g.expandByPoint(_).expandByPoint(m).expandByPoint(p)):(h.push(x,R,D),f.expandByPoint(_).expandByPoint(m).expandByPoint(p))}c&&e.bandById.set(c.semantic_id,{record:c,sourceMesh:t,indices:new Uint32Array(h),worldBox:f}),o&&e.bandById.set(o.semantic_id,{record:o,sourceMesh:t,indices:new Uint32Array(u),worldBox:g});const b=n.geometry,S=b.getAttribute("position"),A=b.getIndex();if(!S||!A)return!1;const T=new Uint32Array(A.count);for(let M=0;M<A.count;M++)T[M]=A.getX(M);const P=new Ve().setFromObject(n);for(const M of e.entry.subcomponents)M.mesh_slot_index===1&&e.bandById.set(M.semantic_id,{record:M,sourceMesh:n,indices:T,worldBox:P.clone()});return e.partitioned=!0,!0}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);return i?i.worldBox.clone():null}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const r=i.sourceMesh.geometry,a=r.getAttribute("position"),o=r.getAttribute("normal");if(!a)return null;const c=new Ot;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new mt(i.indices,1));const l=new Re(i.record.highlight_color_hex||"#2563eb"),d=new gi({name:`DomeHighlight_${e}`,color:l,emissive:l,emissiveIntensity:.65,roughness:.35,metalness:.1,transparent:!0,opacity:.44,depthWrite:!1,side:Ut,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new nt(c,d);h.name=`DomeSubHighlight_${e}`,h.renderOrder=5,h.raycast=()=>{},i.sourceMesh.updateWorldMatrix(!0,!1),h.matrixAutoUpdate=!1,h.matrix.copy(i.sourceMesh.matrixWorld),h.matrixWorld.copy(i.sourceMesh.matrixWorld);const u=i.worldBox.clone(),f=new Sa(u,l);return f.raycast=()=>{},{mesh:h,outline:f,box:u,dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),d.dispose(),f.dispose()}}}}class gx{slotsById=new Map;pubIdBySubId=new Map;registerPilots(e,t){this.slotsById.clear(),this.pubIdBySubId.clear();let n=0;for(const i of Object.values(t.elements_by_id)){const r=e.get(i.pub_id);if(!r)continue;let a=null;if(r.traverse(u=>{!a&&u.isMesh&&(a=u)}),!a)continue;const o=new Ve().setFromObject(a),c=o.max.x-o.min.x,l=o.max.z-o.min.z,d=Math.max(.5*Math.max(c,l),.5),h={entry:i,mesh:a,bbox:o,halfSpan:d,partitioned:!1,bandById:new Map};this.slotsById.set(i.pub_id,h);for(const u of i.subcomponents)this.pubIdBySubId.set(u.semantic_id,i.pub_id);n+=1}return n}hasPilot(e){return this.slotsById.has(e)}getParentIdForSubcomponent(e){return this.pubIdBySubId.get(e)??null}resolveHit(e,t){const n=this.slotsById.get(e);if(!n)return null;const i=n.entry.partition_params,r=Math.max(n.bbox.max.y-n.bbox.min.y,.01),a=(t.point.y-n.bbox.min.y)/r;if(n.entry.element_kind==="pendentive"){const p=Number(i.lower_seat_max_frac??.25),v=Number(i.upper_ring_min_frac??.8);return a<=p?n.entry.subcomponents.find(y=>y.semantic_id.endsWith("_LOWER_SEAT"))??n.entry.subcomponents[0]:a>=v?n.entry.subcomponents.find(y=>y.semantic_id.endsWith("_UPPER_RING"))??n.entry.subcomponents[0]:n.entry.subcomponents.find(y=>y.semantic_id.endsWith("_SPHERICAL_BODY"))??n.entry.subcomponents[0]}const o=i.span_axis_xy??[1,0],c=Number(i.springing_max_frac??.2),l=Number(i.keystone_half_frac??.12),d=Number(i.keystone_min_frac??.72),h=Number(i.intrados_nz_threshold??-.35),u=(n.bbox.min.x+n.bbox.max.x)*.5,f=-((n.bbox.min.z+n.bbox.max.z)*.5),g=t.point.x,_=-t.point.z,m=Math.abs((g-u)*o[0]+(_-f)*o[1])/n.halfSpan;return a<=c?n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_SPRINGING"))??n.entry.subcomponents[0]:m<=l&&a>=d?n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_KEYSTONE"))??n.entry.subcomponents[0]:t.face&&t.face.normal.clone().transformDirection(t.object.matrixWorld).normalize().y<h?n.entry.subcomponents.find(v=>v.semantic_id.endsWith("_INTRADOS"))??n.entry.subcomponents[0]:n.entry.subcomponents.find(p=>p.semantic_id.endsWith("_BODY"))??n.entry.subcomponents[0]}ensurePartitioned(e){if(e.partitioned)return!0;e.bandById.clear();const t=e.mesh;t.updateWorldMatrix(!0,!1);const n=t.geometry,i=n.getAttribute("position"),r=n.getAttribute("uv"),a=n.getIndex();if(!i||!a)return!1;const o=t.matrixWorld,c=new C,l=new C,d=new C,h=new C,u=new C,f=new C,g=new Map;for(const y of e.entry.subcomponents)g.set(y.semantic_id,{indices:[],box:new Ve});const _=(y,b,S,A)=>{if(!y)return;const T=g.get(y);T&&(T.indices.push(b,S,A),T.box.expandByPoint(c).expandByPoint(l).expandByPoint(d))},m=e.entry.partition_params,p=Math.floor(a.count/3),v=Math.max(e.bbox.max.y-e.bbox.min.y,.01);if(e.entry.element_kind==="pendentive"){const y=Number(m.lower_seat_max_frac??.25),b=Number(m.upper_ring_min_frac??.8),S=e.entry.subcomponents.find(P=>P.semantic_id.endsWith("_LOWER_SEAT"))?.semantic_id,A=e.entry.subcomponents.find(P=>P.semantic_id.endsWith("_SPHERICAL_BODY"))?.semantic_id,T=e.entry.subcomponents.find(P=>P.semantic_id.endsWith("_UPPER_RING"))?.semantic_id;for(let P=0;P<p;P++){const M=a.getX(P*3),x=a.getX(P*3+1),R=a.getX(P*3+2);c.fromBufferAttribute(i,M).applyMatrix4(o),l.fromBufferAttribute(i,x).applyMatrix4(o),d.fromBufferAttribute(i,R).applyMatrix4(o);const D=((c.y+l.y+d.y)/3-e.bbox.min.y)/v;D<=y?_(S,M,x,R):D>=b?_(T,M,x,R):_(A,M,x,R)}}else{const y=m.span_axis_xy??[1,0],b=Number(m.springing_max_frac??.2),S=Number(m.keystone_half_frac??.12),A=Number(m.keystone_min_frac??.72),T=Number(m.intrados_nz_threshold??-.35),P=Number(m.pbr_u_stripes_per_unit??6),M=Number(m.pbr_red_phase_threshold??.509),x=(e.bbox.min.x+e.bbox.max.x)*.5,R=-((e.bbox.min.z+e.bbox.max.z)*.5),D=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_SPRINGING"))?.semantic_id,I=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_KEYSTONE"))?.semantic_id,k=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_INTRADOS"))?.semantic_id,z=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_BODY"))?.semantic_id,G=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_PBR_LIGHT_STONE"))?.semantic_id,j=e.entry.subcomponents.find(H=>H.semantic_id.endsWith("_PBR_RED_STONE"))?.semantic_id;for(let H=0;H<p;H++){const ne=a.getX(H*3),re=a.getX(H*3+1),oe=a.getX(H*3+2);c.fromBufferAttribute(i,ne).applyMatrix4(o),l.fromBufferAttribute(i,re).applyMatrix4(o),d.fromBufferAttribute(i,oe).applyMatrix4(o);const Ee=(c.x+l.x+d.x)/3,Ge=((c.y+l.y+d.y)/3-e.bbox.min.y)/v,q=-(c.z+l.z+d.z)/3,te=Math.abs((Ee-x)*y[0]+(q-R)*y[1])/e.halfSpan;h.subVectors(l,c),u.subVectors(d,c),f.crossVectors(h,u).normalize(),Ge<=b?_(D,ne,re,oe):te<=S&&Ge>=A?_(I,ne,re,oe):f.y<T?_(k,ne,re,oe):_(z,ne,re,oe),r&&(((r.getX(ne)+r.getX(re)+r.getX(oe))/3*P%1+1)%1>=M?_(j,ne,re,oe):_(G,ne,re,oe))}}for(const y of e.entry.subcomponents){const b=g.get(y.semantic_id);!b||b.indices.length===0||e.bandById.set(y.semantic_id,{record:y,sourceMesh:t,indices:new Uint32Array(b.indices),worldBox:b.box})}return e.partitioned=!0,!0}createHighlight(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);if(!n||!this.ensurePartitioned(n))return null;const i=n.bandById.get(e);if(!i||i.indices.length===0)return null;const r=i.sourceMesh.geometry,a=r.getAttribute("position"),o=r.getAttribute("normal");if(!a)return null;const c=new Ot;c.setAttribute("position",a),o&&c.setAttribute("normal",o),c.setIndex(new mt(i.indices,1));const l=new Re(i.record.highlight_color_hex),d=new gi({color:l,emissive:l,emissiveIntensity:.58,roughness:.38,metalness:.06,transparent:!0,opacity:i.record.component_kind==="pbr_texture_layer"?.54:.68,side:Ut,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1}),h=new nt(c,d);h.name=`__arch_pendentive_sub_hl_${e}`,h.matrixAutoUpdate=!1,i.sourceMesh.updateWorldMatrix(!0,!1),h.matrix.copy(i.sourceMesh.matrixWorld),h.matrixWorld.copy(i.sourceMesh.matrixWorld),h.renderOrder=13;const u=new Sa(new Ve,l);return u.visible=!1,u.name=`__arch_pendentive_sub_box_${e}`,{mesh:h,outline:u,box:i.worldBox.clone(),dispose:()=>{c.deleteAttribute("position"),c.deleteAttribute("normal"),c.dispose(),d.dispose(),u.dispose()}}}getSubcomponentBox(e){const t=this.pubIdBySubId.get(e);if(!t)return null;const n=this.slotsById.get(t);return!n||!this.ensurePartitioned(n)?null:n.bandById.get(e)?.worldBox.clone()??null}}class Kt{container;repo;callbacks;renderer;scene;camera;controls;pmrem;envRT;modelRoot=null;physicalNodes=new Map;overlayNodes=new Map;nodeToPubId=new Map;nodeToOverlay=new Map;categoryVisibility=new Map;overlayVisibility=new Map;navigationMode="orbit";isolatedId=null;fpv;columnResolver=new px;domeResolver=new mx;archPendResolver=new gx;subHighlight=null;lastCrosshairCheck=0;lastCrosshairLabel=null;prevFrameTime=performance.now();boundWalkShortcutKeyDown;dome05InnerMeshMap=new Map;selectedTarget=null;highlightMeshBackup=new Map;highlightOutline=null;raycaster=new Ap;pointerNdc=new Me;pointerDownPos={x:0,y:0};tween=null;animId=0;frameCount=0;lastFpsSample=performance.now();currentFps=60;lastTelemetryEmit=0;resizeObserver;constructor(e,t,n={}){this.container=e,this.repo=t,this.callbacks=n;const i=Math.max(e.clientWidth,300),r=Math.max(e.clientHeight,240);this.renderer=new dv({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(i,r),this.renderer.outputColorSpace=At,this.renderer.toneMapping=lh,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oh,this.container.appendChild(this.renderer.domElement),this.scene=new Dh,this.scene.background=new Re(14410991),this.scene.fog=new Uc(14410991,130,320),this.pmrem=new pc(this.renderer),this.envRT=this.pmrem.fromScene(new oy,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.58,this.camera=new Vt(45,i/r,.12,600),this.controls=new uv(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.075,this.controls.maxDistance=190,this.controls.minDistance=.8,this.controls.maxPolarAngle=Math.PI*.94,this.setupLighting(),this.applyPresetImmediate(_c[0]),this.fpv=new Qt(this.renderer.domElement,{onPointerLockChange:a=>this.callbacks.onPointerLockChange?.(a),onExitWalkRequest:()=>this.setNavigationMode("orbit")}),this.boundWalkShortcutKeyDown=a=>this.handleWalkShortcutKeys(a),window.addEventListener("keydown",this.boundWalkShortcutKeyDown),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container),this.startLoop()}setupLighting(){const e=new uc(16774888,2.35);e.position.set(86,78,52),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=10,e.shadow.camera.far=240;const t=58;e.shadow.camera.left=-t,e.shadow.camera.right=t,e.shadow.camera.top=t,e.shadow.camera.bottom=-t,e.shadow.bias=-4e-4,e.shadow.normalBias=.025,e.target.position.copy(Nt([38,-21,0])),this.scene.add(e),this.scene.add(e.target);const n=new dp(14215418,12102294,.85);this.scene.add(n);const i=new uc(15660026,.55);i.position.set(-40,32,-60),this.scene.add(i)}async loadModel(e="./models/courtyard_visitor.glb"){const t=new Ev;t.setMeshoptDecoder(ay);const n=await new Promise((c,l)=>{t.load(e,d=>c(d),d=>{if(d.total>0){const h=Math.min(99,Math.round(d.loaded/d.total*100));this.callbacks.onLoadProgress?.("glb",h)}},d=>l(d))});this.callbacks.onLoadProgress?.("parsing",99),this.modelRoot=n.scene,this.physicalNodes.clear(),this.overlayNodes.clear(),this.nodeToPubId.clear(),this.nodeToOverlay.clear(),this.dome05InnerMeshMap.clear();for(const c of this.repo.getAllElements())this.categoryVisibility.set(c.category,!0);this.modelRoot.traverse(c=>{const l=c.userData,d=typeof l?.pub_id=="string"?l.pub_id:null;if(d)this.physicalNodes.set(d,c),c.traverse(h=>{if(this.nodeToPubId.set(h,d),h.isMesh){const u=h;u.castShadow=!0,u.receiveShadow=!0,this.tunePbrMaterial(u),d==="Dome_05"&&!Array.isArray(u.material)&&u.material.name.toLowerCase().includes("kalemisi")&&this.dome05InnerMeshMap.set(u,u.material)}});else if(l?.is_toggleable_overlay===!0){const h=typeof l.overlay_name=="string"?l.overlay_name:c.name;this.overlayNodes.set(h,c),this.overlayVisibility.set(h,!0),c.traverse(u=>{if(this.nodeToOverlay.set(u,h),u.isMesh){const f=u;f.castShadow=!1,f.receiveShadow=!0,this.tuneOverlayMaterial(f)}})}}),this.scene.add(this.modelRoot);const i=this.repo.getColumnsHeritage();i&&this.columnResolver.registerColumns(this.physicalNodes,i);const r=this.repo.getDomesHeritage();r&&this.domeResolver.registerPilotDomes(this.physicalNodes,r);const a=this.repo.getArchesPendentivesHeritage();a&&this.archPendResolver.registerPilots(this.physicalNodes,a),this.applyDome05AzimuthalUvCorrection();const o=this.fpv.buildCollisionWorld(this.physicalNodes,this.repo);return this.callbacks.onBvhReady?.(o),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size),this.emitTelemetryNow(),{physicalCount:this.physicalNodes.size,overlayCount:this.overlayNodes.size}}tunePbrMaterial(e){const t=Array.isArray(e.material)?e.material:[e.material],n=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());for(const i of t)if(i.isMeshStandardMaterial){const r=i;r.envMapIntensity=.7,r.map&&(r.map.anisotropy=n),r.normalMap&&(r.normalMap.anisotropy=n)}}tuneOverlayMaterial(e){const t=Array.isArray(e.material)?e.material:[e.material],n=Math.min(4,this.renderer.capabilities.getMaxAnisotropy());for(const i of t)if(i.isMeshStandardMaterial){const r=i;r.side=Ut,r.polygonOffset=!0,r.polygonOffsetFactor=-1,r.polygonOffsetUnits=-1,(r.transparent||r.alphaTest>0)&&(r.alphaTest=Math.max(r.alphaTest,.35),r.transparent=!1,r.depthWrite=!0),r.map&&(r.map.anisotropy=n)}}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",t=>{this.pointerDownPos={x:t.clientX,y:t.clientY},this.tween=null,this.navigationMode==="walk"&&!this.fpv.isPointerLocked()&&(t.pointerType==="touch"||t.button===0)&&this.fpv.beginDragLook(t.clientX,t.clientY)}),window.addEventListener("pointerup",()=>{this.navigationMode==="walk"&&this.fpv.endDragLook()}),e.addEventListener("pointerup",t=>{const n=Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y);if(this.navigationMode==="walk"){this.fpv.endDragLook(),this.fpv.isPointerLocked()?t.button===0&&this.pickAtCenterCrosshair():n<6&&(t.pointerType==="touch"?this.pickAtPointer(t):t.button===0&&this.fpv.requestPointerLock());return}n<8&&(t.pointerType==="touch"||t.button===0)&&this.pickAtPointer(t)})}handleWalkShortcutKeys(e){const t=e.target?.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||this.navigationMode==="walk"&&(e.code==="KeyE"?(e.preventDefault(),this.pickAtCenterCrosshair()):e.code==="KeyR"&&(e.preventDefault(),this.resetWalkToStart()))}setVirtualWalkInput(e,t){this.fpv.setVirtualInput(e,t)}pickAtCenterCrosshair(){if(!this.modelRoot)return null;this.raycaster.setFromCamera(new Me(0,0),this.camera);const e=this.raycaster.intersectObject(this.modelRoot,!0);for(const t of e)if(this.isObjectEffectivelyVisible(t.object))return this.resolveHitToSelection(t,!1);return null}resolveHitToSelection(e,t){const n=this.nodeToPubId.get(e.object);if(n){if(!t&&this.columnResolver.hasColumn(n)){const r=this.columnResolver.resolveHit(n,e);if(r)return this.selectSubcomponent(r.semantic_id,!1),this.selectedTarget}if(!t&&this.domeResolver.hasPilotDome(n)){const r=this.domeResolver.resolveHit(n,e);if(r)return this.selectDomeSubcomponent(r.semantic_id,!1),this.selectedTarget}if(!t&&this.archPendResolver.hasPilot(n)){const r=this.archPendResolver.resolveHit(n,e);if(r)return this.selectArchPendentiveSubcomponent(r.semantic_id,!1),this.selectedTarget}return this.selectById(n,!1),this.selectedTarget}const i=this.nodeToOverlay.get(e.object);return i?(this.selectOverlayByName(i,!1),this.selectedTarget):null}updateCrosshairHover(){if(!this.modelRoot)return;this.raycaster.setFromCamera(new Me(0,0),this.camera);const e=this.raycaster.intersectObject(this.modelRoot,!0);let t=null;for(const n of e){if(!this.isObjectEffectivelyVisible(n.object))continue;const i=this.nodeToPubId.get(n.object);if(i){if(this.columnResolver.hasColumn(i)){const o=this.columnResolver.resolveHit(i,n);if(o){t=`${i.replace("_Detailed","")} › ${o.name_tr}`;break}}if(this.domeResolver.hasPilotDome(i)){const o=this.domeResolver.resolveHit(i,n);if(o){t=`${i} › ${o.name_tr}`;break}}if(this.archPendResolver.hasPilot(i)){const o=this.archPendResolver.resolveHit(i,n);if(o){t=`${i} › ${o.name_tr}`;break}}const a=this.repo.getById(i);t=a?a.name:i;break}const r=this.nodeToOverlay.get(n.object);if(r){t=`${r} (Süsleme)`;break}}t!==this.lastCrosshairLabel&&(this.lastCrosshairLabel=t,this.callbacks.onCrosshairHover?.(t))}setNavigationMode(e,t){if(!(this.navigationMode===e&&!t)){if(this.navigationMode=e,this.tween=null,e==="walk"){if(this.isolatedId&&this.exitIsolation(),this.controls.enabled=!1,this.fpv.setActive(!0,this.camera),t){const n=this.fpv.teleportToStopById(t,this.camera);!n.ok&&n.reason&&this.callbacks.onToast?.(n.reason)}else this.fpv.syncCamera(this.camera);this.callbacks.onCrosshairHover?.(null),this.lastCrosshairLabel=null}else{this.fpv.setActive(!1),this.fpv.setVirtualInput(0,0),this.controls.enabled=!0;const n=this.fpv.getLookTargetGlb();this.controls.target.copy(n),this.camera.fov=46,this.camera.updateProjectionMatrix(),this.controls.update(),this.callbacks.onCrosshairHover?.(null),this.lastCrosshairLabel=null}this.callbacks.onNavModeChange?.(e)}}getNavigationMode(){return this.navigationMode}teleportToTourStop(e){if(this.navigationMode!=="walk")return this.setNavigationMode("walk",e),{ok:!0};const t=this.fpv.teleportToStopById(e,this.camera);return!t.ok&&t.reason&&this.callbacks.onToast?.(t.reason),t}static PLAN_MIN_X=4.9;static PLAN_MAX_X=71.3;static PLAN_MIN_Y=-57.3;static PLAN_MAX_Y=16.5;ifcXyToPlanPct(e,t){const n=Math.max(Kt.PLAN_MAX_X-Kt.PLAN_MIN_X,Kt.PLAN_MAX_Y-Kt.PLAN_MIN_Y,1);return[(e-Kt.PLAN_MIN_X)/n*100,(t-Kt.PLAN_MIN_Y)/n*100]}planPctToIfcXy(e,t){const n=Math.max(Kt.PLAN_MAX_X-Kt.PLAN_MIN_X,Kt.PLAN_MAX_Y-Kt.PLAN_MIN_Y,1);return[Kt.PLAN_MIN_X+e/100*n,Kt.PLAN_MIN_Y+t/100*n]}safeTeleportToPlanPct(e,t){const[n,i]=this.planPctToIfcXy(e,t);return this.safeTeleportToIfcXY(n,i)}safeTeleportToIfcXY(e,t){const n=this.fpv.safeTeleportToIfcXY(e,t);return n.ok?(this.navigationMode!=="walk"?(this.navigationMode="walk",this.isolatedId&&this.exitIsolation(),this.controls.enabled=!1,this.fpv.setActive(!0,this.camera),this.callbacks.onNavModeChange?.("walk")):this.fpv.syncCamera(this.camera),this.callbacks.onToast?.("Seçilen avlu konumuna geçildi."),n):(this.callbacks.onToast?.(n.reason??"Seçilen noktaya geçilemedi."),n)}resetWalkToStart(){const e=this.fpv.resetToStart(this.camera);return e.ok&&this.callbacks.onToast?.("Başlangıç noktasına (Ana Giriş) dönüldü."),e}updatePointerNdc(e){const t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}getRaycastHit(e){if(!this.modelRoot)return null;this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const t=this.raycaster.intersectObject(this.modelRoot,!0);for(const n of t)if(this.isObjectEffectivelyVisible(n.object))return n;return null}isObjectEffectivelyVisible(e){let t=e;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}pickAtPointer(e){const t=this.getRaycastHit(e);if(!t){this.clearSelection();return}this.resolveHitToSelection(t,e.shiftKey)}getNodePlanPos(e){const t=this.physicalNodes.get(e);if(!t)return null;const n=new Ve().setFromObject(t);if(n.isEmpty())return null;const i=xn(n.getCenter(new C));return this.ifcXyToPlanPct(i[0],i[1])}selectSubcomponent(e,t=!1){const n=this.columnResolver.getParentIdForSubcomponent(e),i=this.repo.getColumnSubcomponentById(e);if(!n||!i)return!1;const r=this.repo.getById(n);if(!r)return!1;this.clearHighlight();const a=this.columnResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"subcomponent",parentId:n,parentRecord:r,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&this.focusOnBox(a.box,2.4,9),!0):!1}selectDomeSubcomponent(e,t=!1){const n=this.domeResolver.getParentIdForSubcomponent(e),i=this.repo.getDomeSubcomponentById(e);if(!n||!i)return!1;const r=this.repo.getById(n);if(!r)return!1;this.clearHighlight();const a=this.domeResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"domeSubcomponent",parentId:n,parentRecord:r,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(i.mesh_slot_index===1?this.focusDomeCloseUp(n,"inner",!1):this.focusOnBox(a.box,4.5,16)),!0):!1}focusDomeCloseUp(e,t="outer",n=!0){const i=this.repo.getByName(e),r=this.physicalNodes.get(e);if(!i||!r)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),n&&this.selectById(i.pub_id,!1);const a=new Ve().setFromObject(r),o=a.getCenter(new C),[c,l]=xn(o),d=a.min.y,h=a.max.y,u=Math.max(h-d,2),f=new C(38.1,-20.5,0),g=new C().subVectors(f,new C(c,l,0));if(g.z=0,g.lengthSq()<.01&&g.set(0,-1,0),g.normalize(),t==="inner"){const _=new C(c+g.x*1.15,l+g.y*1.15,Math.max(d-5.2,2.2)),m=new C(c,l,d+u*.58);this.animateCamera(Nt([_.x,_.y,_.z]),Nt([m.x,m.y,m.z]),52,620)}else{const _=new C(c+g.x*9.2,l+g.y*9.2,h+4.2),m=new C(c,l,d+u*.52);this.animateCamera(Nt([_.x,_.y,_.z]),Nt([m.x,m.y,m.z]),42,620)}return!0}applyDome05AzimuthalUvCorrection(){if(this.dome05InnerMeshMap.size!==0)for(const e of this.dome05InnerMeshMap.keys()){const t=e.geometry,n=t.getAttribute("position"),i=t.getAttribute("uv");if(!n||!i)continue;let r=1/0,a=-1/0,o=1/0,c=-1/0,l=1/0,d=-1/0;for(let p=0;p<n.count;p++){const v=n.getX(p),y=n.getY(p),b=n.getZ(p);v<r&&(r=v),v>a&&(a=v),y<o&&(o=y),y>c&&(c=y),b<l&&(l=b),b>d&&(d=b)}const h=(r+a)*.5,u=(l+d)*.5,f=Math.max(c-o,1e-4);let g=1e-4;for(let p=0;p<n.count;p++){const v=Math.hypot(n.getX(p)-h,n.getZ(p)-u);v>g&&(g=v)}const _=.442,m=new Float32Array(n.count*2);for(let p=0;p<n.count;p++){const v=i.getX(p)-.5,y=i.getY(p)-.5,b=Math.hypot(v,y);if(b<1e-6){m[p*2]=.5,m[p*2+1]=.5;continue}const S=Math.min(Math.max(Math.hypot(n.getX(p)-h,n.getZ(p)-u)/g,0),1),A=Math.min(Math.max((n.getY(p)-o)/f,0),1),T=_*(Math.atan2(S,A)/(Math.PI*.5));m[p*2]=.5+v/b*T,m[p*2+1]=.5+y/b*T}t.setAttribute("uv",new mt(m,2)),t.attributes.uv.needsUpdate=!0}}selectArchPendentiveSubcomponent(e,t=!1){const n=this.archPendResolver.getParentIdForSubcomponent(e),i=this.repo.getArchPendentiveSubcomponentById(e);if(!n||!i)return!1;const r=this.repo.getById(n);if(!r)return!1;this.clearHighlight();const a=this.archPendResolver.createHighlight(e);return a?(this.subHighlight=a,this.scene.add(a.mesh),this.scene.add(a.outline),this.selectedTarget={kind:"archPendentiveSubcomponent",parentId:n,parentRecord:r,subcomponent:i},this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(r.category==="transitions"?this.focusArchPendentiveCloseUp(r.name,!1):this.focusOnBox(a.box,4.2,14)),!0):!1}focusArchPendentiveCloseUp(e,t=!0){const n=this.repo.getByName(e),i=this.physicalNodes.get(e);if(!n||!i)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),t&&this.selectById(n.pub_id,!1);const r=new Ve().setFromObject(i),[a,o,c]=xn(r.getCenter(new C)),l=new C(38.1,-20.5,0),d=new C().subVectors(l,new C(a,o,0));if(d.z=0,d.lengthSq()<.01&&d.set(0,-1,0),d.normalize(),n.category==="transitions"&&!n.name.startsWith("RoofStepWall_")){const h=new C(a+d.x*2.2,o+d.y*2.2,Math.max(r.min.y-4.4,2)),u=new C(a,o,(r.min.y+r.max.y)*.52);this.animateCamera(Nt([h.x,h.y,h.z]),Nt([u.x,u.y,u.z]),54,620)}else{const h=new C(a+d.x*9.8,o+d.y*9.8,Math.max(c-1.1,1.4)),u=new C(a,o,c);this.animateCamera(Nt([h.x,h.y,h.z]),Nt([u.x,u.y,u.z]),44,620)}return!0}selectParentOfSubcomponent(e=!1){this.selectedTarget?.kind==="subcomponent"||this.selectedTarget?.kind==="domeSubcomponent"||this.selectedTarget?.kind==="archPendentiveSubcomponent"?this.selectById(this.selectedTarget.parentId,e):this.selectedTarget?.kind==="physical"&&this.selectById(this.selectedTarget.pubId,e)}focusColumnCloseUp(e){const t=this.repo.getByName(e),n=this.physicalNodes.get(e);if(!t||!n)return!1;this.navigationMode==="walk"&&this.setNavigationMode("orbit"),this.selectById(t.pub_id,!1);const i=new Ve().setFromObject(n),[r,a,o]=xn(i.getCenter(new C)),c=new C(r,a,o),l=new C(38.1,-20.5,1.5),d=new C().subVectors(l,c);d.z=0,d.lengthSq()<.01&&d.set(0,-1,0),d.normalize();const h=c.clone().addScaledVector(d,8.2);return h.z=Math.max(o-.3,.8),this.animateCamera(Nt([h.x,h.y,h.z]),Nt([c.x,c.y,c.z]),42,620),!0}selectById(e,t=!1){const n=this.repo.getById(e),i=this.physicalNodes.get(e);if(!n||!i)return;this.clearHighlight(),this.selectedTarget={kind:"physical",pubId:e,record:n};const r=n.category!=="arches"&&n.category!=="transitions"&&n.category!=="tierods"&&n.category!=="domes"&&n.category!=="columns";this.applyHighlight(i,13929e3,r),this.callbacks.onSelectionChange?.(this.selectedTarget),t&&(n.category==="arches"||n.category==="transitions"?this.focusArchPendentiveCloseUp(n.name,!1):this.focusOnObject(i))}selectOverlayByName(e,t=!1){const n=this.repo.getOverlay(e),i=this.overlayNodes.get(e);!n||!i||(this.clearHighlight(),this.selectedTarget={kind:"overlay",name:e,record:n},this.applyHighlight(i,2845872),this.callbacks.onSelectionChange?.(this.selectedTarget),t&&this.focusOnObject(i))}clearSelection(){this.clearHighlight(),this.selectedTarget=null,this.callbacks.onSelectionChange?.(null)}getSelectedTarget(){return this.selectedTarget}applyHighlight(e,t,n=!0){const i=new Re(t);if(e.traverse(r=>{if(r.isMesh){const a=r;this.highlightMeshBackup.set(a,a.material);const c=(Array.isArray(a.material)?a.material:[a.material]).map(l=>{const d=l.clone();if(d.isMeshStandardMaterial){const h=d;h.emissive=i.clone(),h.emissiveIntensity=n?.42:.5}return d});a.material=Array.isArray(a.material)?c:c[0]}}),n){const r=new Ve().setFromObject(e);r.isEmpty()||(this.highlightOutline=new Sa(r,new Re(t)),this.scene.add(this.highlightOutline))}}clearHighlight(){for(const[e,t]of this.highlightMeshBackup.entries()){const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.dispose();e.material=t}this.highlightMeshBackup.clear(),this.highlightOutline&&(this.scene.remove(this.highlightOutline),this.highlightOutline.dispose(),this.highlightOutline=null),this.subHighlight&&(this.scene.remove(this.subHighlight.mesh),this.scene.remove(this.subHighlight.outline),this.subHighlight.dispose(),this.subHighlight=null)}focusSelected(){if(!this.selectedTarget)return;if(this.selectedTarget.kind==="subcomponent"){const t=this.columnResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,2.4,9);return}}if(this.selectedTarget.kind==="domeSubcomponent"){if(this.selectedTarget.subcomponent.mesh_slot_index===1){this.focusDomeCloseUp(this.selectedTarget.parentId,"inner",!1);return}const t=this.domeResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,4.5,16);return}}if(this.selectedTarget.kind==="archPendentiveSubcomponent"){if(this.selectedTarget.parentRecord.category==="transitions"){this.focusArchPendentiveCloseUp(this.selectedTarget.parentRecord.name,!1);return}const t=this.archPendResolver.getSubcomponentBox(this.selectedTarget.subcomponent.semantic_id);if(t){this.focusOnBox(t,4.2,14);return}}const e=this.selectedTarget.kind==="physical"?this.physicalNodes.get(this.selectedTarget.pubId):this.selectedTarget.kind==="subcomponent"||this.selectedTarget.kind==="domeSubcomponent"||this.selectedTarget.kind==="archPendentiveSubcomponent"?this.physicalNodes.get(this.selectedTarget.parentId):this.overlayNodes.get(this.selectedTarget.name);e&&this.focusOnObject(e)}focusOnBox(e,t=3.8,n=65){if(e.isEmpty())return;const i=e.getCenter(new C),r=e.getSize(new C),a=Math.max(r.length()*.5,.55),o=new C().subVectors(this.camera.position,this.controls.target);o.lengthSq()<.01&&o.set(1,.35,1),o.normalize();const c=Math.min(Math.max(a*2.8,t),n),l=i.clone().addScaledVector(o,c);l.y<-1.4&&(l.y=-.6),this.animateCamera(l,i,44,580)}focusOnObject(e){const t=new Ve().setFromObject(e);this.focusOnBox(t,3.8,65)}toggleIsolateSelected(){if(this.isolatedId)return this.exitIsolation(),!1;if(!this.selectedTarget||this.selectedTarget.kind==="overlay")return!1;const e=this.selectedTarget.kind==="physical"?this.selectedTarget.pubId:this.selectedTarget.parentId;this.isolatedId=e;for(const[n,i]of this.physicalNodes.entries())i.visible=n===e;for(const n of this.overlayNodes.values())n.visible=!1;const t=this.physicalNodes.get(e);return t&&this.focusOnObject(t),!0}exitIsolation(){this.isolatedId&&(this.isolatedId=null,this.syncVisibility())}isIsolated(){return this.isolatedId!==null}setCategoryVisibility(e,t){this.isolatedId=null,this.categoryVisibility.set(e,t),this.syncVisibility()}setAllCategoriesVisibility(e){this.isolatedId=null;for(const t of this.categoryVisibility.keys())this.categoryVisibility.set(t,e);this.syncVisibility()}setOverlayVisibility(e,t){this.isolatedId=null,this.overlayVisibility.set(e,t),this.syncVisibility(),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size)}setAllOverlaysVisibility(e){this.isolatedId=null;for(const t of this.overlayNodes.keys())this.overlayVisibility.set(t,e);this.syncVisibility(),this.callbacks.onOverlayStateChange?.(this.getVisibleOverlayCount(),this.overlayNodes.size)}getVisibleOverlayCount(){let e=0;for(const t of this.overlayVisibility.values())t&&(e+=1);return e}syncVisibility(){for(const[e,t]of this.physicalNodes.entries()){const n=this.repo.getById(e);t.visible=n?this.categoryVisibility.get(n.category)??!0:!0}for(const[e,t]of this.overlayNodes.entries())t.visible=this.overlayVisibility.get(e)??!0}applyPreset(e){const t=_c.find(n=>n.id===e);t&&(this.navigationMode==="walk"&&this.setNavigationMode("orbit"),this.animateCamera(Nt(t.positionIfc),Nt(t.targetIfc),t.fov,700))}applyPresetImmediate(e){this.camera.fov=e.fov,this.camera.position.copy(Nt(e.positionIfc)),this.controls.target.copy(Nt(e.targetIfc)),this.camera.updateProjectionMatrix(),this.controls.update()}animateCamera(e,t,n,i){this.tween={startPos:this.camera.position.clone(),endPos:e,startTarget:this.controls.target.clone(),endTarget:t,startFov:this.camera.fov,endFov:n,startTime:performance.now(),durationMs:i}}handleResize(){const e=Math.max(this.container.clientWidth,100),t=Math.max(this.container.clientHeight,100);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}emitTelemetryNow(){const e=this.renderer.info,t=performance.memory,n=t?Math.round(t.usedJSHeapSize/(1024*1024)):null;this.callbacks.onTelemetry?.({fps:this.currentFps,drawCalls:e.render.calls,triangles:e.render.triangles,loadedPhysicalCount:this.physicalNodes.size,loadedOverlayCount:this.overlayNodes.size,visibleOverlayCount:this.getVisibleOverlayCount(),jsHeapMb:n})}startLoop(){this.prevFrameTime=performance.now();const e=t=>{this.animId=requestAnimationFrame(e);const n=Math.min(Math.max((t-this.prevFrameTime)/1e3,.001),.05);if(this.prevFrameTime=t,this.navigationMode==="walk"){this.fpv.update(n,this.camera);const i=xn(this.camera.position),r=xn(this.fpv.getLookTargetGlb()),[a,o]=this.ifcXyToPlanPct(i[0],i[1]),[c,l]=this.ifcXyToPlanPct(r[0],r[1]);this.callbacks.onCameraPlanUpdate?.(a,o,c,l),t-this.lastCrosshairCheck>=130&&(this.lastCrosshairCheck=t,this.updateCrosshairHover(),this.callbacks.onWalkStatus?.(this.fpv.getTelemetry()))}else{if(this.tween){const d=Math.min(1,(t-this.tween.startTime)/this.tween.durationMs),h=d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2;this.camera.position.lerpVectors(this.tween.startPos,this.tween.endPos,h),this.controls.target.lerpVectors(this.tween.startTarget,this.tween.endTarget,h),this.camera.fov=ci.lerp(this.tween.startFov,this.tween.endFov,h),this.camera.updateProjectionMatrix(),d>=1&&(this.tween=null)}this.controls.update();const i=xn(this.camera.position),r=xn(this.controls.target),[a,o]=this.ifcXyToPlanPct(i[0],i[1]),[c,l]=this.ifcXyToPlanPct(r[0],r[1]);this.callbacks.onCameraPlanUpdate?.(a,o,c,l)}this.renderer.render(this.scene,this.camera),this.frameCount+=1,t-this.lastFpsSample>=600&&(this.currentFps=Math.round(this.frameCount*1e3/(t-this.lastFpsSample)),this.frameCount=0,this.lastFpsSample=t),t-this.lastTelemetryEmit>=750&&(this.lastTelemetryEmit=t,this.emitTelemetryNow())};this.animId=requestAnimationFrame(e)}dispose(){cancelAnimationFrame(this.animId),window.removeEventListener("keydown",this.boundWalkShortcutKeyDown),this.fpv.dispose(),this.resizeObserver.disconnect(),this.clearHighlight(),this.envRT.dispose(),this.pmrem.dispose(),this.controls.dispose(),this.renderer.dispose()}}const nh=["columns","domes","transitions","arches","spandrels","walls","windows","doors","portals","floors","roofs","fountain","finials","tierods","other"];class bx{container;repo;cb;activeTab="layers";searchQuery="";classFilter="";selectedPubId=null;selectedOverlay=null;currentNavMode="orbit";activeTourStopId="main_entrance";visibleOverlaysCount=59;totalOverlaysCount=59;categoryStates=new Map;overlayStates=new Map;constructor(e,t,n){this.container=e,this.repo=t,this.cb=n}initialize(){for(const e of nh)this.categoryStates.set(e,!0);for(const e of this.repo.getAllOverlays())this.overlayStates.set(e.name,!0);this.totalOverlaysCount=this.repo.getAllOverlays().length,this.visibleOverlaysCount=this.totalOverlaysCount,this.render()}setNavMode(e,t){this.currentNavMode=e,t!==void 0&&(this.activeTourStopId=t),this.render()}setOverlaySummary(e,t){this.visibleOverlaysCount=e,this.totalOverlaysCount=t;const n=this.container.querySelector("[data-overlay-count-badge]");n&&(n.textContent=`${e}/${t}`)}setSelection(e,t){this.selectedPubId=e,this.selectedOverlay=t,(this.activeTab==="tree"||this.activeTab==="overlays")&&this.renderBody()}render(){this.container.innerHTML=`
      <div class="panel-tabs panel-tabs-3">
        <button class="panel-tab ${this.activeTab==="layers"?"active":""}" data-tab="layers">${Q("tabLayers")}</button>
        <button class="panel-tab ${this.activeTab==="tree"?"active":""}" data-tab="tree">${Q("tabTree")}</button>
        <button class="panel-tab ${this.activeTab==="overlays"?"active":""}" data-tab="overlays">${Q("tabOverlays")}</button>
        <button class="panel-tab mobile-close-tab" data-close-left title="Kapat">×</button>
      </div>
      <div class="panel-body" data-left-body></div>
    `,this.container.querySelectorAll("[data-tab]").forEach(e=>{e.addEventListener("click",()=>{this.activeTab=e.dataset.tab,this.render()})}),this.container.querySelector("[data-close-left]")?.addEventListener("click",()=>{this.cb.onCloseMobile?.()}),this.renderBody()}renderBody(){const e=this.container.querySelector("[data-left-body]");e&&(this.activeTab==="layers"?this.renderLayersTab(e):this.activeTab==="tree"?this.renderTreeTab(e):this.renderOverlaysTab(e))}renderLayersTab(e){const t=this.repo.getCategoryMap(),i=[{key:"overview",label:Q("camGroupOverview")},{key:"facades",label:Q("camGroupFacades")},{key:"eyelevel",label:Q("camGroupEyelevel")},{key:"details",label:Q("camGroupDetails")}].map(o=>{const c=_c.filter(l=>l.group===o.key);return`
          <div class="cam-group">
            <div class="cam-group-label">${o.label}</div>
            <div class="cam-grid">
              ${c.map(l=>`<button class="cam-btn" data-cam-preset="${l.id}">${Q(l.labelKey)}</button>`).join("")}
            </div>
          </div>
        `}).join(""),r=nh.filter(o=>(t.get(o)?.length??0)>0).map(o=>{const c=t.get(o)?.length??0,l=this.categoryStates.get(o)??!0;return`
          <div class="cat-row">
            <label class="cat-label">
              <input type="checkbox" data-cat-check="${o}" ${l?"checked":""} />
              <span>${ra(o)}</span>
            </label>
            <span class="count-pill">${c}</span>
          </div>
        `}).join(""),a=el.map(o=>`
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
          <button class="btn-xs" data-walk-reset title="Ana Giriş noktasına dön">${Q("walkReturnStart")}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
          <button class="btn-xs ${this.currentNavMode==="orbit"?"primary":""}" data-set-nav="orbit" style="justify-content:center;padding:6px 8px;">${Q("navModeOrbit")}</button>
          <button class="btn-xs ${this.currentNavMode==="walk"?"heritage":""}" data-set-nav="walk" style="justify-content:center;padding:6px 8px;">${Q("navModeWalk")}</button>
        </div>
        <div class="sec-header" style="margin-bottom:4px;">
          <span style="font-size:10.5px;font-weight:700;color:var(--text-secondary);">${Q("walkTourStopsTitle")}</span>
        </div>
        <div style="font-size:10.5px;color:var(--text-muted);margin-bottom:6px;">${Q("walkTourStopsHint")}</div>
        ${a}
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${Q("sectionCameraPresets")}</h3>
        </div>
        ${i}
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${Q("sectionOverlayMaster")}</h3>
          <span class="count-pill" data-overlay-count-badge>${this.visibleOverlaysCount}/${this.totalOverlaysCount}</span>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-bottom:8px;">${Q("overlaysMasterHint")}</div>
        <div class="mini-actions">
          <button class="btn-xs heritage" data-ov-all="on">${Q("overlaysAllOn")}</button>
          <button class="btn-xs" data-ov-all="off">${Q("overlaysAllOff")}</button>
        </div>
      </div>

      <div class="sec-block">
        <div class="sec-header">
          <h3 class="sec-title">${Q("sectionArchitecturalCategories")}</h3>
          <div class="mini-actions">
            <button class="btn-xs" data-cat-all="on">${Q("showAllCategories")}</button>
            <button class="btn-xs" data-cat-all="off">${Q("hideAllCategories")}</button>
          </div>
        </div>
        ${r}
      </div>
    `,e.querySelectorAll("[data-set-nav]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.setNav;this.currentNavMode=c,this.cb.onNavModeChange(c),this.renderBody()})}),e.querySelectorAll("[data-tour-stop]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.tourStop;this.currentNavMode="walk",this.activeTourStopId=c,this.cb.onTourStopSelect(c),this.renderBody(),this.cb.onCloseMobile?.()})}),e.querySelector("[data-walk-reset]")?.addEventListener("click",()=>{this.activeTourStopId="main_entrance",this.cb.onWalkResetStart(),this.renderBody()}),e.querySelectorAll("[data-ov-all]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.ovAll==="on";for(const l of this.overlayStates.keys())this.overlayStates.set(l,c);this.visibleOverlaysCount=c?this.totalOverlaysCount:0,this.cb.onAllOverlaysToggle(c),this.render()})}),e.querySelectorAll("[data-cam-preset]").forEach(o=>{o.addEventListener("click",()=>{o.dataset.camPreset&&(this.cb.onCameraPreset(o.dataset.camPreset),this.cb.onCloseMobile?.())})}),e.querySelectorAll("[data-cat-check]").forEach(o=>{o.addEventListener("change",()=>{const c=o.dataset.catCheck;this.categoryStates.set(c,o.checked),this.cb.onCategoryToggle(c,o.checked)})}),e.querySelectorAll("[data-cat-all]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.catAll==="on";for(const l of this.categoryStates.keys())this.categoryStates.set(l,c);this.cb.onAllCategoriesToggle(c),this.renderBody()})})}renderTreeTab(e){const t=this.repo.getUniqueClasses(),n=this.repo.searchElements(this.searchQuery,this.classFilter),i=n.length===0?`<div style="padding:18px;text-align:center;color:var(--text-muted);">${Q("searchNoResults")}</div>`:n.slice(0,220).map(c=>`
                <div class="tree-item ${c.pub_id===this.selectedPubId?"selected":""}" data-pub-id="${c.pub_id}">
                  <div>
                    <div class="tree-item-name">${this.escapeHtml(c.name)}</div>
                    <div class="tree-item-meta">${ra(c.category)} • ${this.escapeHtml(c.wing)}</div>
                  </div>
                  <span class="count-pill">${c.ifc_class.replace("Ifc","")}</span>
                </div>
              `).join("");e.innerHTML=`
      <div class="search-box">
        <input class="search-input" type="search" data-search-input value="${this.escapeHtml(this.searchQuery)}" placeholder="Eleman adı, kanat veya malzeme ara..." />
        <select class="filter-select" data-class-select>
          <option value="">${Q("filterAllClasses")}</option>
          ${t.map(c=>`<option value="${c}" ${c===this.classFilter?"selected":""}>${c}</option>`).join("")}
        </select>
        <div class="search-count">${n.length} / ${this.repo.getAllElements().length} ${Q("searchResultsCount")}</div>
      </div>
      <div data-tree-list>${i}</div>
    `;const r=e.querySelector("[data-search-input]");r?.addEventListener("input",()=>{this.searchQuery=r.value;const c=e.querySelector("[data-tree-list]");if(c){const l=this.repo.searchElements(this.searchQuery,this.classFilter),d=e.querySelector(".search-count");d&&(d.textContent=`${l.length} / ${this.repo.getAllElements().length} ${Q("searchResultsCount")}`),c.innerHTML=l.length===0?`<div style="padding:18px;text-align:center;color:var(--text-muted);">${Q("searchNoResults")}</div>`:l.slice(0,220).map(h=>`
              <div class="tree-item ${h.pub_id===this.selectedPubId?"selected":""}" data-pub-id="${h.pub_id}">
                <div>
                  <div class="tree-item-name">${this.escapeHtml(h.name)}</div>
                  <div class="tree-item-meta">${ra(h.category)} • ${this.escapeHtml(h.wing)}</div>
                </div>
                <span class="count-pill">${h.ifc_class.replace("Ifc","")}</span>
              </div>
            `).join(""),this.bindTreeItems(c)}});const a=e.querySelector("[data-class-select]");a?.addEventListener("change",()=>{this.classFilter=a.value,this.renderBody()});const o=e.querySelector("[data-tree-list]");o&&this.bindTreeItems(o)}bindTreeItems(e){e.querySelectorAll("[data-pub-id]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.pubId;n&&(this.cb.onSelectPhysical(n,!0),this.cb.onCloseMobile?.())})})}renderOverlaysTab(e){const t=this.repo.getAllOverlays(),n=new Map;for(const r of t){const a=r.material_key||"other",o=n.get(a)??[];o.push(r),n.set(a,o)}const i=Array.from(n.entries()).map(([r,a])=>{const o=a.map(c=>{const l=this.overlayStates.get(c.name)??!0;return`
              <div class="overlay-row ${c.name===this.selectedOverlay?"selected":""}">
                <input type="checkbox" data-ov-check="${this.escapeHtml(c.name)}" ${l?"checked":""} />
                <button class="overlay-name-btn" data-ov-focus="${this.escapeHtml(c.name)}">${this.escapeHtml(c.name)}</button>
                <span class="count-pill">CC BY-SA</span>
              </div>
            `}).join("");return`
          <div class="sec-block">
            <div class="sec-header">
              <h3 class="sec-title">${this.escapeHtml(r)}</h3>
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
          <button class="btn-xs heritage" data-ov-all2="on">${Q("overlaysAllOn")}</button>
          <button class="btn-xs" data-ov-all2="off">${Q("overlaysAllOff")}</button>
        </div>
      </div>
      ${i}
    `,e.querySelectorAll("[data-ov-all2]").forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.ovAll2==="on";for(const o of this.overlayStates.keys())this.overlayStates.set(o,a);this.visibleOverlaysCount=a?this.totalOverlaysCount:0,this.cb.onAllOverlaysToggle(a),this.render()})}),e.querySelectorAll("[data-ov-check]").forEach(r=>{r.addEventListener("change",()=>{const a=r.dataset.ovCheck;this.overlayStates.set(a,r.checked),this.cb.onOverlayToggle(a,r.checked)})}),e.querySelectorAll("[data-ov-focus]").forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.ovFocus;this.cb.onSelectOverlay(a,!0),this.cb.onCloseMobile?.()})})}escapeHtml(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}const _x=[{id:"general",label:"Genel Bilgiler"},{id:"geometry",label:"Mimari Özellik"},{id:"material",label:"Malzeme & Teknik"},{id:"heritage",label:"Tarihçe & İşlev"},{id:"sources",label:"Kaynaklar & Kanıt"}],ih={A:"Düzey A — Doğrudan ilgili elemana ait akademik veya arşivsel belge",B:"Düzey B — Akademik kaynak ve mekânsal/fotoğrafik eşleştirmeyle güçlü destek",C:"Düzey C — Eleman grubuna ilişkin belgelenmiş genel bilgi",D:"Düzey D — Görsel benzerliğe veya mimari yoruma dayalı çıkarım",E:"Düzey E — Tarihî rivayet veya doğrulanmamış bilgi"};class vx{container;repo;cb;target=null;lastSelectionKey="";isolated=!1;activeTab="general";constructor(e,t,n){this.container=e,this.repo=t,this.cb=n}setSelection(e,t){const n=e?e.kind==="physical"?`phys:${e.pubId}`:e.kind==="overlay"?`ov:${e.name}`:`${e.kind}:${e.parentId}:${e.subcomponent.semantic_id}`:"empty",i=n!==this.lastSelectionKey;if(this.lastSelectionKey=n,this.target=e,this.isolated=t,this.render(),i){const r=this.container.querySelector(".panel-body");r&&(r.scrollTop=0)}}setIsolated(e){this.isolated=e,this.render()}setActiveTab(e){this.activeTab=e,this.render()}getActiveTab(){return this.activeTab}render(){const e=this.target?this.target.kind==="subcomponent"||this.target.kind==="domeSubcomponent"||this.target.kind==="archPendentiveSubcomponent"?`${this.target.parentRecord.name.replace("_Detailed","")} Parça`:this.target.kind==="physical"?this.target.record.ifc_class.replace("Ifc",""):"Süsleme":"332 + 59",t=`
      <div class="inspector-head">
        <h2>${Q("inspectorTitle")}</h2>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="count-pill">${e}</span>
          <button class="btn-xs mobile-close-btn" data-close-right title="Kapat">×</button>
        </div>
      </div>
    `;if(!this.target){this.renderEmpty(t);return}if(this.target.kind==="subcomponent")this.renderColumnSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="domeSubcomponent")this.renderDomeSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="archPendentiveSubcomponent")this.renderArchPendentiveSubcomponent(t,this.target.parentRecord,this.target.subcomponent);else if(this.target.kind==="physical"){const n=this.target.record.pub_id,i=this.repo.getPilotArchPendentiveById(n),r=this.repo.getTieRodHeritageById(n),a=this.repo.getPilotDomeById(n),o=this.repo.getDomeLinkedPhysicalById(n),c=this.repo.getDomeInventoryById(n);i?this.renderPilotArchPendentiveParent(t,this.target.record,i):r?this.renderTieRodHeritage(t,this.target.record,r):a?this.renderPilotDomeParent(t,this.target.record,a):o?this.renderLinkedDomePhysical(t,this.target.record,o):c?this.renderNonPilotDomeInventory(t,this.target.record,c):this.renderPhysical(t,this.target.record)}else this.renderOverlay(t,this.target.record)}renderEmpty(e){const t=this.repo.getColumnsHeritage(),n=this.repo.getDomesHeritage(),i=this.repo.getArchesPendentivesHeritage();this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="inspector-empty">
          <div style="font-size:28px;color:var(--accent-heritage);">◈</div>
          <h3>${Q("inspectorEmptyTitle")}</h3>
          <p style="font-size:12px;margin:0;">${Q("inspectorEmptyBody")}</p>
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
          <strong>Ziyaretçi Sürümü Bilgilendirmesi:</strong> Bu platform yalnızca kültürel miras görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm veya mühendislik analizi amacıyla kullanılmamalıdır.
        </div>
      </div>
    `,this.bindEmptyActions()}bindEmptyActions(){this.container.querySelector("[data-close-right]")?.addEventListener("click",()=>this.cb.onCloseMobile?.()),this.container.querySelectorAll("[data-jump-col]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.jumpCol&&(this.cb.onJumpToColumn(e.dataset.jumpCol),this.cb.onCloseMobile?.())})}),this.container.querySelectorAll("[data-jump-dome]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.jumpDome,n=e.dataset.domeView||"outer";t&&(this.cb.onFocusDomeView(t,n),this.cb.onCloseMobile?.())})}),this.container.querySelector("[data-open-dome-inv]")?.addEventListener("click",()=>{this.cb.onOpenDomeInventory(),this.cb.onCloseMobile?.()}),this.container.querySelectorAll("[data-jump-ap]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.jumpAp&&(this.cb.onFocusArchPendentiveCloseUp(e.dataset.jumpAp,!0),this.cb.onCloseMobile?.())})}),this.container.querySelector("[data-open-ap-inv]")?.addEventListener("click",()=>{this.cb.onOpenArchPendentiveInventory(),this.cb.onCloseMobile?.()})}renderTabBar(){return`
      <div class="insp-tabs" role="tablist" aria-label="Bilgi Sekmeleri">
        ${_x.map(e=>`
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
    `}renderColumnSubcomponent(e,t,n){const i=this.repo.getColumnHeritageById(t.pub_id),r=i?.parent_heritage??null;let a="";this.activeTab==="general"?a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Bileşen Kimliği ve İşlevi</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Karşılığı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Bağlı Sütun</th><td>${this.esc(n.parent_pub_id)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(r?.true_geo_direction??t.wing)}</td></tr>
            <tr><th>Avlu Bölgesi</th><td>${this.esc(r?.architectural_zone??t.wing)}</td></tr>
            <tr><th>Mimari İşlevi</th><td>${this.esc(n.architectural_function)}</td></tr>
            <tr><th>Kanıt Düzeyi</th><td><span class="ev-pill ev-${n.evidence_level}">Düzey ${n.evidence_level}</span></td></tr>
          </table>
        </div>`:this.activeTab==="geometry"?a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Konum ve Nitelik</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Bölüm</th><td>${this.esc(n.name_tr)}</td></tr>
            <tr><th>Avlu Bölgesi</th><td>${this.esc(r?.architectural_zone??t.wing)}</td></tr>
            <tr><th>Bileşen Türü</th><td>${n.is_metal_component?"Metal Bilezik / Kenet Elemanı":"Taş Taşıyıcı Bileşen"}</td></tr>
            <tr><th>Mimari Ayrım</th><td>Kesit profili değişimi ve mimari birleşim sınırı</td></tr>
          </table>
          <div class="uncertainty-box" style="margin-top:8px;">Bu platform yalnızca görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm için kullanılmaz.</div>
        </div>`:this.activeTab==="material"?a=`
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
            ${r?`<tr><th>Sütunun Tarihî Önemi</th><td>${this.esc(r.historical_architectural_significance)}</td></tr>`:""}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:a=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11px;font-weight:600;margin:5px 0;">${this.esc(ih[n.evidence_level])}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`,this.container.innerHTML=`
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
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-col-parent="true">Ana Sütuna Dön</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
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
    `}renderPilotDomeParent(e,t,n){let i="";this.activeTab==="general"?i=`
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
        </div>`:this.activeTab==="geometry"?i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Konum ve Bileşen Yapısı</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Taşıyıcı Yük Yolu</th><td>${this.esc(n.structural_load_path_tr)}</td></tr>
            <tr><th>İlişkili Kemerler</th><td class="mono">${this.esc(n.linked_arches.join(", ")||"—")}</td></tr>
          </table>
          <div class="uncertainty-box" style="margin-top:8px;">Bu platform yalnızca görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm için kullanılmaz.</div>
        </div>`:this.activeTab==="material"?i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            ${Object.entries(n.material_and_construction).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}
            <tr><th>Kalem İşi Süsleme</th><td>${this.esc(n.kalemisi_detail_tr||(n.has_kalemisi_layer?"Mevcut (Fotoğraf referanslı)":"Genel sıva yüzeyi"))}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Özellikler</h3></div>
          <table class="kv-table">
            ${Object.entries(n.historical_and_architectural).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Bilimsel Notlar & Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:i=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11px;font-weight:600;margin:5px 0;">${this.esc(ih[n.evidence_level])}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`,this.container.innerHTML=`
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
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?Q("actionExitIsolate"):Q("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderPilotDomeStrip(n,null)}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderDomeSubcomponent(e,t,n){const i=this.repo.getPilotDomeById(t.pub_id);let r="";this.activeTab==="general"?r=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kubbe Alt Bileşeni</h3></div>
          <table class="kv-table">
            <tr><th>Türkçe Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Adı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Bağlı Kubbe</th><td>${this.esc(t.name)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`:this.activeTab==="geometry"?r=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Katman Konumu</h3></div>
          <table class="kv-table">
            <tr><th>Katman Türü</th><td>${this.esc(n.layer_badge_tr||"Mimari Yüzey Bölgesi")}</td></tr>
            <tr><th>Bağlı Kubbe</th><td>${this.esc(t.name)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
          <div class="uncertainty-box" style="margin-top:8px;">Bu platform yalnızca görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm için kullanılmaz.</div>
        </div>`:this.activeTab==="material"?r=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme</th><td><strong>${this.esc(n.material_name_tr)}</strong></td></tr>
            <tr><th>Yapım Tekniği</th><td>${this.esc(n.historical_construction_technique)}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari İşlev</h3></div><p style="font-size:12px;margin:0;">${this.esc(n.architectural_function)}</p></div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:r=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Kanıt Düzeyi</h3></div>
          <div class="attr-card">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div>
          </div>
        </div>
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`,this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${this.esc(n.highlight_color_hex)};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.layer_badge_tr||"Kubbe Parçası")}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(t.pub_id)}">Ana Kubbeye Dön</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderPilotDomeStrip(i,n.semantic_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${r}</div>
      </div>
    `,this.bindActions()}renderLinkedDomePhysical(e,t,n){const i=this.repo.getPilotDomeById(n.parent_dome_id);let r="";this.activeTab==="general"?r=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Yapı Elemanı Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>Bağlı Kubbe</th><td><button class="inline-link-btn mono" data-phys-id="${this.esc(n.parent_dome_id)}">${this.esc(n.parent_dome_id)}</button></td></tr>
            <tr><th>Mimari İşlevi</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`:this.activeTab==="geometry"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Yapısal Konum</h3></div>
        <p style="font-size:12px;margin:0;">${this.esc(n.parent_dome_id)} kubbesiyle yapısal bütünlük içinde yer alan ${n.is_metal_component?"metal alem":"kubbe geçiş"} elemanıdır.</p></div>`:this.activeTab==="material"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
        <table class="kv-table">
          ${Object.entries(n.material_and_technique).map(([a,o])=>`<tr><th>${this.esc(this.humanizeKey(a))}</th><td>${this.esc(o)}</td></tr>`).join("")}
        </table></div>`:this.activeTab==="heritage"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bağlam</h3></div><p style="font-size:12px;margin:0;">${this.esc(n.architectural_function)}</p></div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`,this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${n.is_metal_component?"#a16207":"#7c3aed"};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.short_label)}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(n.parent_dome_id)}">Ana Kubbe (${this.esc(n.parent_dome_id)})</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?Q("actionExitIsolate"):Q("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderPilotDomeStrip(i,t.pub_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${r}</div>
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
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs heritage" data-open-dome-inv="true">28 Kubbe Planı</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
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
    `}renderPilotArchPendentiveParent(e,t,n){let i="";this.activeTab==="general"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari Kimlik</h3></div>
          <table class="kv-table">
            <tr><th>Başlık</th><td><strong>${this.esc(n.title_tr)}</strong></td></tr>
            <tr><th>Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function_tr)}</td></tr>
            <tr><th>İlişkili Sütunlar</th><td class="mono">${this.esc(n.linked_columns.join(", ")||"—")}</td></tr>
            <tr><th>İlişkili Kubbeler</th><td class="mono">${this.esc(n.linked_domes.join(", ")||"—")}</td></tr>
          </table>
        </div>`:this.activeTab==="geometry"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari Biçim & Taşıyıcı Rol</h3></div>
          <p style="font-size:12px;margin:0;">${this.esc(n.architectural_function_tr)}</p>
        </div>`:this.activeTab==="material"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            ${Object.entries(n.material_and_construction).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>`:this.activeTab==="heritage"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bağlam</h3></div>
          <table class="kv-table">
            ${Object.entries(n.historical_and_architectural).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}
          </table>
        </div>
        ${n.uncertainties?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Belirsizlikler</h3></div><div class="uncertainty-box">${this.esc(n.uncertainties)}</div></div>`:""}`:i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Akademik Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`,this.container.innerHTML=`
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
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?Q("actionExitIsolate"):Q("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderArchPendStrip(n,null)}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderArchPendentiveSubcomponent(e,t,n){const i=this.repo.getPilotArchPendentiveById(t.pub_id);let r="";this.activeTab==="general"||this.activeTab==="geometry"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Alt Bölge Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Türkçe Adı</th><td><strong>${this.esc(n.name_tr)}</strong></td></tr>
            <tr><th>İngilizce Adı</th><td>${this.esc(n.name_en)}</td></tr>
            <tr><th>Katman Türü</th><td>${this.esc(n.layer_badge_tr||"Mimari Alt Bölge")}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function)}</td></tr>
          </table>
        </div>`:this.activeTab==="material"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme</th><td><strong>${this.esc(n.material_name_tr)}</strong></td></tr>
            <tr><th>Yapım Tekniği</th><td>${this.esc(n.historical_construction_technique)}</td></tr>
          </table>
        </div>`:this.activeTab==="heritage"?r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Mimari İşlev & Belirsizlikler</h3></div>
          <p style="font-size:12px;margin:0 0 8px;">${this.esc(n.architectural_function)}</p>
          ${n.uncertainties?`<div class="uncertainty-box">${this.esc(n.uncertainties)}</div>`:""}
        </div>`:r=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Kanıt ve Akademik Kaynaklar</h3></div>
          <div class="attr-card"><span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(n.evidence_rationale)}</div></div>
          ${this.renderCitationsHtml(n.academic_sources)}
        </div>`,this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:${this.esc(n.highlight_color_hex)};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-derived">${this.esc(n.layer_badge_tr)}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(n.name_tr)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-phys-id="${this.esc(t.pub_id)}">Ana Elemana Dön</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${i?this.renderArchPendStrip(i,n.semantic_id):""}
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${r}</div>
      </div>
    `,this.bindActions()}renderTieRodHeritage(e,t,n){let i="";this.activeTab==="general"||this.activeTab==="geometry"?i=`
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">Metal Gergi Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Başlık</th><td><strong>${this.esc(n.title_tr)}</strong></td></tr>
            <tr><th>Grup</th><td>${this.esc(n.architectural_group_tr)}</td></tr>
            <tr><th>Coğrafi Yön</th><td>${this.esc(n.true_geo_direction)}</td></tr>
            <tr><th>Mimari İşlev</th><td>${this.esc(n.architectural_function_tr)}</td></tr>
            ${n.linked_arch_pub_id?`<tr><th>İlişkili Kemer</th><td><button class="inline-link-btn mono" data-phys-id="${this.esc(n.linked_arch_pub_id)}">${this.esc(n.linked_arch_pub_id)}</button></td></tr>`:""}
          </table>
        </div>`:this.activeTab==="material"?i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div><table class="kv-table">${Object.entries(n.material_and_construction).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}</table></div>`:this.activeTab==="heritage"?i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Bağlam</h3></div><table class="kv-table">${Object.entries(n.historical_and_architectural).map(([r,a])=>`<tr><th>${this.esc(this.humanizeKey(r))}</th><td>${this.esc(a)}</td></tr>`).join("")}</table></div>`:i=`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Akademik Kaynaklar</h3></div>${this.renderCitationsHtml(n.academic_sources)}</div>`,this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero" style="border-left-color:#334155;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="ev-pill ev-${n.evidence_level}">Kanıt Düzeyi ${n.evidence_level}</span>
            <span class="badge badge-measured">Dövme Demir Gergi</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        ${this.renderTabBar()}
        <div class="insp-tab-panel">${i}</div>
      </div>
    `,this.bindActions()}renderPhysical(e,t){const n=this.repo.getColumnHeritageById(t.pub_id),i=n?.parent_heritage??null,r=this.evidenceBadgeClass(t.evidence_category),a=t.material_attributions.length>0?t.material_attributions.map(c=>`
          <div class="attr-card">
            <div style="font-weight:700;">${this.esc(c.material_id)}</div>
            <div style="color:var(--text-secondary);">Yazar: ${this.esc(c.author)} • Lisans: <strong>${this.esc(c.license)}</strong></div>
            ${c.notes?`<div style="margin-top:3px;font-size:11px;color:var(--text-muted);">${this.esc(c.notes)}</div>`:""}
            ${c.url?`<div style="margin-top:4px;"><a href="${this.esc(c.url)}" target="_blank" rel="noopener noreferrer">${Q("openWikimediaSource")} ↗</a></div>`:""}
          </div>`).join(""):`<div style="font-size:11.5px;color:var(--text-muted);">${Q("noAttributions")}</div>`;let o="";this.activeTab==="general"?o=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Eleman Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Eleman Adı</th><td><strong>${this.esc(t.name)}</strong></td></tr>
            <tr><th>${Q("fieldIfcClass")}</th><td class="mono">${this.esc(t.ifc_class)}</td></tr>
            <tr><th>${Q("fieldCategory")}</th><td>${ra(t.category)}</td></tr>
            <tr><th>${Q("fieldWing")}</th><td>${this.esc(t.wing)}</td></tr>
            ${i?`<tr><th>Coğrafi Yön</th><td>${this.esc(i.true_geo_direction)}</td></tr>`:""}
            ${i?`<tr><th>Mimari Bölge</th><td>${this.esc(i.architectural_zone)}</td></tr>`:""}
          </table>
        </div>`:this.activeTab==="geometry"?o=`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Mimari Durum</h3></div>
          <table class="kv-table">
            <tr><th>Görselleştirme Katmanı</th><td>${pr(t.evidence_category)}</td></tr>
            ${i?`<tr><th>Başlık Tipi</th><td>${this.esc(i.capital_type)}</td></tr>`:""}
            ${Object.entries(t.heritage_meta).map(([c,l])=>`<tr><th>${this.esc(c)}</th><td>${this.esc(l)}</td></tr>`).join("")}
          </table>
          <div class="uncertainty-box" style="margin-top:8px;">Bu platform yalnızca görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm için kullanılmaz.</div>
        </div>`:this.activeTab==="material"?o=i?`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Malzeme ve Yapım Tekniği</h3></div>
          <table class="kv-table">
            <tr><th>Tarihî Taş Adı</th><td><strong>${this.esc(i.historical_stone_name_ottoman)}</strong></td></tr>
            <tr><th>Jeolojik Durum</th><td>${this.esc(i.geological_type)}</td></tr>
            <tr><th>Ocak / Köken Ref.</th><td>${this.esc(i.geological_quarry_origin)}</td></tr>
            <tr><th>Devşirme Durumu</th><td>${this.esc(i.is_spolia)} (${this.esc(i.spolia_procurement_site_or_region)})</td></tr>
            <tr><th>Başlık</th><td>${this.esc(i.capital_material)} — ${this.esc(i.capital_type)}</td></tr>
            <tr><th>Bilezikler</th><td>${this.esc(i.collars_archival_record)}</td></tr>
            <tr><th>Kaide ve Seki</th><td>${this.esc(i.base_and_stylobate)}</td></tr>
          </table>
        </div>`:`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Yüzey ve Malzeme Bilgisi</h3></div>
          <table class="kv-table">
            <tr><th>Malzeme Katmanları</th><td class="mono">${this.esc(t.pbr_materials.join(", ")||"—")}</td></tr>
            ${t.material_note?`<tr><th>Açıklama</th><td>${this.esc(t.material_note)}</td></tr>`:""}
          </table>
        </div>`:this.activeTab==="heritage"?o=i?`
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">Tarihî ve Mimari Bilgi</h3></div>
          <table class="kv-table">
            <tr><th>Mimari Önemi</th><td>${this.esc(i.historical_architectural_significance)}</td></tr>
            <tr><th>Arşivsel Kayıt</th><td>${this.esc(i.archival_historical_material_record)}</td></tr>
          </table>
        </div>`:`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Bağlam</h3></div><p style="font-size:12px;margin:0;">${this.esc(t.material_note||"Süleymaniye Camii avlusu yapısal mimari elemanıdır.")}</p></div>`:o=`
        ${i?`<div class="sec-block"><div class="sec-header"><h3 class="sec-title">Tarihî Kanıt Düzeyi</h3></div><div class="attr-card"><span class="ev-pill ev-${i.historical_evidence_level}">Kanıt Düzeyi ${i.historical_evidence_level}</span><div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;">${this.esc(i.evidence_level_rationale)}</div></div></div>`:""}
        <div class="sec-block"><div class="sec-header"><h3 class="sec-title">${Q("sectionAttributionAndEvidence")}</h3></div>${a}</div>`,this.container.innerHTML=`
      ${e}
      <div class="panel-body">
        <div class="elem-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge ${r}">${pr(t.evidence_category)}</span>
            ${i?`<span class="ev-pill ev-${i.historical_evidence_level}">Kanıt: ${i.historical_evidence_level}</span>`:`<span class="badge badge-unverified">${Q("inspectorTypePhysical")}</span>`}
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs ${this.isolated?"heritage":""}" data-act="isolate">${this.isolated?Q("actionExitIsolate"):Q("actionIsolate")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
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
            <span class="badge ${n}">${pr(t.evidence_category)}</span>
            <span class="badge badge-derived">${Q("inspectorTypeOverlay")}</span>
          </div>
          <h3 class="elem-hero-name">${this.esc(t.name)}</h3>
          <div class="elem-actions">
            <button class="btn-xs primary" data-act="focus">${Q("actionFocus")}</button>
            <button class="btn-xs" data-act="clear">${Q("actionClearSelection")}</button>
          </div>
        </div>
        <div class="sec-block">
          <div class="sec-header"><h3 class="sec-title">${Q("sectionAttributionAndEvidence")}</h3></div>
          <table class="kv-table">
            <tr><th>${Q("fieldEvidenceCategory")}</th><td>${pr(t.evidence_category)}</td></tr>
            <tr><th>Güven Düzeyi</th><td>${this.esc(t.confidence)}</td></tr>
            <tr><th>Yazar</th><td>${this.esc(t.author)}</td></tr>
            <tr><th>Lisans</th><td><span class="badge badge-photo">${this.esc(t.license)}</span></td></tr>
            <tr><th>Kaynak</th><td>${this.esc(t.source_reference)}</td></tr>
            ${t.notes?`<tr><th>Not</th><td>${this.esc(t.notes)}</td></tr>`:""}
          </table>
          ${t.canonical_url?`<div style="margin-top:8px;"><a href="${this.esc(t.canonical_url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary);font-weight:600;text-decoration:none;">${Q("openWikimediaSource")} ↗</a></div>`:""}
        </div>
      </div>
    `,this.bindActions()}bindActions(){this.container.querySelector("[data-close-right]")?.addEventListener("click",()=>this.cb.onCloseMobile?.()),this.container.querySelector('[data-act="focus"]')?.addEventListener("click",()=>{this.cb.onFocus(),this.cb.onCloseMobile?.()}),this.container.querySelector('[data-act="isolate"]')?.addEventListener("click",()=>{this.isolated=this.cb.onToggleIsolate(),this.render()}),this.container.querySelector('[data-act="clear"]')?.addEventListener("click",()=>this.cb.onClearSelection()),this.container.querySelectorAll("[data-insp-tab]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.inspTab;t&&t!==this.activeTab&&(this.activeTab=t,this.render())})}),this.container.querySelectorAll("[data-col-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.colSub&&this.cb.onSelectSubcomponent(e.dataset.colSub,!1)})}),this.container.querySelectorAll("[data-col-parent]").forEach(e=>{e.addEventListener("click",()=>this.cb.onSelectParentColumn(!1))}),this.container.querySelectorAll("[data-dome-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.domeSub&&this.cb.onSelectDomeSubcomponent(e.dataset.domeSub,!1)})}),this.container.querySelectorAll("[data-phys-id]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.physId&&this.cb.onSelectPhysicalById(e.dataset.physId,!1)})}),this.container.querySelectorAll("[data-dome-cam]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.domeCam,n=e.dataset.domeView||"outer";t&&(this.cb.onFocusDomeView(t,n,!1),this.cb.onCloseMobile?.())})}),this.container.querySelectorAll("[data-open-dome-inv]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onOpenDomeInventory(),this.cb.onCloseMobile?.()})}),this.container.querySelectorAll("[data-ap-sub]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.apSub&&this.cb.onSelectArchPendentiveSubcomponent(e.dataset.apSub,!1)})}),this.container.querySelectorAll("[data-open-ap-inv]").forEach(e=>{e.addEventListener("click",()=>{this.cb.onOpenArchPendentiveInventory(),this.cb.onCloseMobile?.()})}),this.container.querySelectorAll("[data-ap-cam]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.apCam&&(this.cb.onFocusArchPendentiveCloseUp(e.dataset.apCam,!1),this.cb.onCloseMobile?.())})})}renderCitationsHtml(e){return!e||e.length===0?'<div style="font-size:11px;color:var(--text-muted);">Kaynak kaydı bulunmamaktadır.</div>':e.map(t=>`
      <div class="attr-card">
        <div style="font-weight:700;color:var(--text-primary);">${this.esc(t.citation)}</div>
        <div class="mono" style="font-size:10.5px;color:var(--accent-primary);margin-top:2px;">${this.esc(t.printed_pages)}</div>
        ${t.note?`<div style="font-size:11px;color:var(--text-secondary);margin-top:3px;">${this.esc(t.note)}</div>`:""}
      </div>`).join("")}humanizeKey(e){return e.replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}evidenceBadgeClass(e){return e==="Measured Geometry"?"badge-measured":e==="Photo-Referenced Appearance"?"badge-photo":e==="Interpretive Reconstruction"?"badge-interpretive":"badge-derived"}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class yx{navEl;perfEl;constructor(e){e.innerHTML=`
      <div class="status-group">
        <span class="status-pill status-brand-pill"><span class="status-label">Süleymaniye Camii Avlusu</span> • Tarihî Görselleştirme</span>
        <span class="status-pill" data-st-nav>Mod: Model İnceleme</span>
      </div>
      <div class="status-group">
        <span class="status-pill" data-st-perf>FPS: --</span>
      </div>
    `,this.navEl=e.querySelector("[data-st-nav]"),this.perfEl=e.querySelector("[data-st-perf]")}updateNavMode(e){this.navEl.textContent=e==="walk"?"Mod: Sanal Gezi":"Mod: Model İnceleme"}updateTelemetry(e){this.perfEl.textContent=`${e.fps} FPS | ${e.drawCalls} DC | ${e.loadedPhysicalCount} Eleman | ${e.visibleOverlayCount}/${e.loadedOverlayCount} Süsleme`}}class xx{root;svgEl=null;camDot=null;camCone=null;selDot=null;planData=null;svgW=200;svgH=154;collapsed=!1;onTeleportRequest;constructor(e,t){this.onTeleportRequest=t,this.root=document.createElement("div"),this.root.className="minimap-card",this.root.innerHTML=`
      <div class="minimap-head">
        <span>${Q("minimapTitle")}</span>
        <button class="btn-xs" data-action="toggle-minimap" title="Küçült/Büyüt">–</button>
      </div>
      <div class="minimap-svg-wrap">
        <svg viewBox="0 0 ${this.svgW} ${this.svgH}" xmlns="http://www.w3.org/2000/svg" title="${Q("walkTeleportHint")}"></svg>
      </div>
      <div class="minimap-foot">
        <span>${Q("walkTeleportHint")}</span>
        <span class="mono">2B</span>
      </div>
    `,e.appendChild(this.root),this.svgEl=this.root.querySelector("svg"),this.svgEl?.addEventListener("click",i=>{if(!this.svgEl||!this.onTeleportRequest)return;const r=this.svgEl.getBoundingClientRect(),a=(i.clientX-r.left)/r.width*this.svgW,o=(i.clientY-r.top)/r.height*this.svgH,[c,l]=this.svgToPlanPct(a,o);this.onTeleportRequest(c,l)});const n=this.root.querySelector('[data-action="toggle-minimap"]');n?.addEventListener("click",()=>{this.collapsed=!this.collapsed;const i=this.root.querySelector(".minimap-svg-wrap"),r=this.root.querySelector(".minimap-foot");i&&(i.style.display=this.collapsed?"none":"block"),r&&(r.style.display=this.collapsed?"none":"flex"),n&&(n.textContent=this.collapsed?"+":"–")})}setPlanData(e){this.planData=e,this.renderStaticPlan()}setCollapsed(e){this.collapsed=e;const t=this.root.querySelector(".minimap-svg-wrap"),n=this.root.querySelector(".minimap-foot"),i=this.root.querySelector('[data-action="toggle-minimap"]');t&&(t.style.display=e?"none":"block"),n&&(n.style.display=e?"none":"flex"),i&&(i.textContent=e?"+":"–")}planToSvg(e,t){const i=Math.min((this.svgW-24)/100,(this.svgH-24)/100),r=(this.svgW-100*i)*.5,a=(this.svgH-100*i)*.5;return[r+e*i,this.svgH-(a+t*i)]}svgToPlanPct(e,t){const i=Math.min((this.svgW-24)/100,(this.svgH-24)/100),r=(this.svgW-100*i)*.5,a=(this.svgH-100*i)*.5;return[(e-r)/i,(this.svgH-t-a)/i]}polyPoints(e){return e.map(([t,n])=>this.planToSvg(t,n).map(i=>i.toFixed(1)).join(",")).join(" ")}renderStaticPlan(){if(!this.svgEl||!this.planData)return;const e="http://www.w3.org/2000/svg";this.svgEl.innerHTML="";const t=(n,i)=>{const r=document.createElementNS(e,n);for(const[a,o]of Object.entries(i))r.setAttribute(a,o);return this.svgEl.appendChild(r),r};t("polygon",{points:this.polyPoints(this.planData.outer_footprint_plan),fill:"#dfd9cc",stroke:"#6c6558","stroke-width":"1.2"}),t("polygon",{points:this.polyPoints(this.planData.inner_courtyard_plan),fill:"#f9f7f2",stroke:"#999080","stroke-width":"0.9"});for(const n of this.planData.domes){const[i,r]=this.planToSvg(n.px,n.py);t("circle",{cx:i.toFixed(1),cy:r.toFixed(1),r:"4.6",fill:"#cad4de",stroke:"#7c8b99","stroke-width":"0.6",opacity:"0.85"})}for(const n of this.planData.columns){const[i,r]=this.planToSvg(n.px,n.py);t("circle",{cx:i.toFixed(1),cy:r.toFixed(1),r:"1.6",fill:"#5c4b3c"})}t("polygon",{points:this.polyPoints(this.planData.fountain_plan),fill:"#9a4f34",stroke:"#592919","stroke-width":"0.8"}),this.camCone=t("polygon",{points:"0,0 0,0 0,0",fill:"rgba(31, 77, 120, 0.24)",stroke:"rgba(31, 77, 120, 0.55)","stroke-width":"0.7"}),this.selDot=t("circle",{cx:"-20",cy:"-20",r:"4.2",fill:"#d48a28",stroke:"#ffffff","stroke-width":"1.2"}),this.camDot=t("circle",{cx:"100",cy:"77",r:"3.6",fill:"#1f4d78",stroke:"#ffffff","stroke-width":"1.3"})}updateCameraPlan(e,t,n,i){if(!this.camDot||!this.camCone)return;const[r,a]=this.planToSvg(e,t),[o,c]=this.planToSvg(n,i),l=Math.max(4,Math.min(this.svgW-4,r)),d=Math.max(4,Math.min(this.svgH-4,a));this.camDot.setAttribute("cx",l.toFixed(1)),this.camDot.setAttribute("cy",d.toFixed(1));const h=Math.atan2(c-d,o-l),u=24,f=.44,g=l+Math.cos(h-f)*u,_=d+Math.sin(h-f)*u,m=l+Math.cos(h+f)*u,p=d+Math.sin(h+f)*u;this.camCone.setAttribute("points",`${l.toFixed(1)},${d.toFixed(1)} ${g.toFixed(1)},${_.toFixed(1)} ${m.toFixed(1)},${p.toFixed(1)}`)}setSelectedPlanPos(e){if(!this.selDot)return;if(!e){this.selDot.setAttribute("cx","-20"),this.selDot.setAttribute("cy","-20");return}const[t,n]=this.planToSvg(e[0],e[1]);this.selDot.setAttribute("cx",t.toFixed(1)),this.selDot.setAttribute("cy",n.toFixed(1))}}const Ci={son_cemaat_center:"#9a3412",son_cemaat_high:"#b45309",side_portico:"#475569",nw_raised:"#1d4ed8",nw_standard:"#0f766e",shared_corners:"#b91c1c"},Mx={son_cemaat_center:"Merkez (D05)",son_cemaat_high:"Son Cemaat",side_portico:"Yan Revak",nw_raised:"KB Yüks.",nw_standard:"KB Std.",shared_corners:"Ortak Köşe"};class Sx{root;cb;data=null;open=!1;activeTab="plan";filter="all";selectedPubId=null;constructor(e,t){this.cb=t,this.root=document.createElement("div"),this.root.className="dome-inv-panel hidden",this.root.dataset.domeInvPanel="true",e.appendChild(this.root),this.render()}setData(e){this.data=e,this.render()}setOpen(e){this.open=e,this.root.classList.toggle("hidden",!e),e&&this.render()}isOpen(){return this.open}setSelectedId(e){this.selectedPubId=e,this.open&&this.render()}resolveSixGroup(e){return e.six_group_code?e.six_group_code:e.is_shared_corner?"shared_corners":e.dome_id==="Dome_05"?"son_cemaat_center":"side_portico"}getFilteredDomes(){if(!this.data)return[];const e=this.data.inventory_28_domes;return this.filter==="all"?e:e.filter(t=>this.resolveSixGroup(t)===this.filter)}renderCourtyardPlanSvg(e){const t=e.plan_geometry,n=([o,c])=>[6+o*.88,100-(6+c*.88)],i=o=>o.map(c=>n(c).map(l=>l.toFixed(2)).join(",")).join(" "),r=new Set(this.getFilteredDomes().map(o=>o.pub_id)),a=e.inventory_28_domes.map(o=>{const[c,l]=n(o.plan_sxy),d=o.dome_id==="Dome_05"?4.2:o.six_group_code==="son_cemaat_high"?3.5:3,h=this.resolveSixGroup(o),u=Ci[h],f=this.selectedPubId===o.pub_id,g=!r.has(o.pub_id),_=o.dome_id.replace("Dome_","");return`
          <g class="dome-svg-node ${f?"selected":""} ${g?"dimmed":""}"
             data-plan-dome-id="${this.esc(o.pub_id)}" style="cursor:pointer;">
            <title>${this.esc(o.dome_id)} (${this.esc(o.six_group_label_tr||o.architectural_group_tr)})${o.is_shared_corner?" [ORTAK KÖŞE]":""}</title>
            ${o.is_shared_corner?`<circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${(d+.95).toFixed(2)}" fill="none" stroke="#991b1b" stroke-width="0.55" stroke-dasharray="1.3 0.8" />`:""}
            ${f?`<circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${(d+1.5).toFixed(2)}" fill="none" stroke="#eab308" stroke-width="0.95" />`:""}
            <circle cx="${c.toFixed(2)}" cy="${l.toFixed(2)}" r="${d.toFixed(2)}"
              fill="${u}" fill-opacity="${g?"0.22":"0.92"}"
              stroke="${f?"#ffffff":"#1e293b"}" stroke-width="${f?"0.6":"0.35"}" />
            <text x="${c.toFixed(2)}" y="${(l+.9).toFixed(2)}" text-anchor="middle" font-size="2.6" font-weight="700" fill="#ffffff" pointer-events="none">${_}</text>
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
          <span><i style="background:${Ci.son_cemaat_center}"></i>Merkez (1)</span>
          <span><i style="background:${Ci.son_cemaat_high}"></i>Son Cemaat (6)</span>
          <span><i style="background:${Ci.side_portico}"></i>Yan Revak (10)</span>
          <span><i style="background:${Ci.nw_raised}"></i>KB Yüks. (3)</span>
          <span><i style="background:${Ci.nw_standard}"></i>KB Std. (4)</span>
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
    `}renderWhy28Svg(){const c=[];for(let l=0;l<7;l++)for(let d=0;d<9;d++){if(!(l===0||l===6||d===0||d===8))continue;const u=(l===0||l===6)&&(d===0||d===8),g=l===0&&d===4?"#9a3412":u?"#b91c1c":l===0?"#b45309":l===6&&d>=3&&d<=5?"#1d4ed8":"#475569";c.push(`<rect x="${28+d*24+2}" y="${24+l*24+2}" width="20" height="20" rx="4" fill="${g}" fill-opacity="0.88" stroke="${u?"#fee2e2":"#ffffff"}" stroke-width="${u?"1.4":"0.8"}" />`)}return`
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
                  ${e.map(i=>{const r=this.resolveSixGroup(i);return`
                      <tr class="${this.selectedPubId===i.pub_id?"selected":""}" data-dome-row-id="${this.esc(i.pub_id)}">
                        <td><span class="grp-dot" style="background:${Ci[r]}"></span><strong>${this.esc(i.short_code)}</strong>${i.is_shared_corner?'<span class="corner-mini-tag">Köşe</span>':""}</td>
                        <td>${this.esc(Mx[r])}</td>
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
    `,this.root.querySelector("[data-dome-inv-close]")?.addEventListener("click",()=>this.cb.onClosePanel()),this.root.querySelectorAll("[data-dome-tab]").forEach(i=>{i.addEventListener("click",()=>{this.activeTab=i.dataset.domeTab,this.render()})}),this.root.querySelectorAll("[data-dome-filter]").forEach(i=>{i.addEventListener("click",()=>{this.filter=i.dataset.domeFilter,this.render()})}),this.root.querySelectorAll("[data-jump-group-filter]").forEach(i=>{i.addEventListener("click",()=>{this.filter=i.dataset.jumpGroupFilter,this.activeTab="plan",this.render()})}),this.root.querySelectorAll("[data-plan-dome-id], [data-dome-row-id]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.planDomeId||i.dataset.domeRowId;r&&this.cb.onSelectDome(r)})})}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class Tx{root;cb;data=null;open=!1;filter="arcade";selectedPubId=null;constructor(e,t){this.cb=t,this.root=document.createElement("div"),this.root.className="dome-inv-panel ap-inv-panel hidden",this.root.dataset.archPendInvPanel="true",e.appendChild(this.root),this.render()}setData(e){this.data=e,this.render()}setOpen(e){this.open=e,this.root.classList.toggle("hidden",!e),e&&this.render()}isOpen(){return this.open}setSelectedId(e){this.selectedPubId=e,e&&this.data&&(this.data.inventory_24_arcade_arches.some(t=>t.pub_id===e)?this.filter="arcade":this.data.inventory_28_transverse_arches.some(t=>t.pub_id===e)?this.filter="transverse":this.data.inventory_28_pendentive_units.some(t=>t.pub_id===e)?this.filter="pendentive":this.data.inventory_37_tierods.some(t=>t.pub_id===e)&&(this.filter="tierod")),this.open&&this.render()}renderPlanSvg(e){const t=e.plan_geometry,n=([c,l])=>[6+c*.88,100-(6+l*.88)],i=c=>c.map(l=>n(l).map(d=>d.toFixed(2)).join(",")).join(" "),r=this.filter==="arcade"?e.inventory_24_arcade_arches:this.filter==="transverse"?e.inventory_28_transverse_arches:this.filter==="pendentive"?e.inventory_28_pendentive_units:e.inventory_37_tierods,a=this.filter==="arcade"?"#b45309":this.filter==="transverse"?"#0f766e":this.filter==="pendentive"?"#6d28d9":"#1e293b",o=r.filter(c=>c.plan_sxy).map(c=>{const[l,d]=n(c.plan_sxy),h=this.selectedPubId===c.pub_id;return`
          <g data-ap-id="${this.esc(c.pub_id)}" style="cursor:pointer;">
            <title>${this.esc(c.element_name)} • ${this.esc(c.wing_tr)}</title>
            ${h?`<circle cx="${l.toFixed(2)}" cy="${d.toFixed(2)}" r="4.2" fill="none" stroke="#eab308" stroke-width="0.95" />`:""}
            <circle cx="${l.toFixed(2)}" cy="${d.toFixed(2)}" r="${h?"3.1":"2.3"}" fill="${a}" stroke="#ffffff" stroke-width="0.35" />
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
    `,this.root.querySelector("[data-ap-close]")?.addEventListener("click",()=>this.cb.onClosePanel()),this.root.querySelectorAll("[data-ap-filter]").forEach(t=>{t.addEventListener("click",()=>{this.filter=t.dataset.apFilter,this.render()})}),this.root.querySelectorAll("[data-ap-id]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.apId;n&&this.cb.onSelectElement(n)})})}esc(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}async function Ex(){const s=document.getElementById("app");if(!s)return;const e=window.innerWidth<=960;s.innerHTML=`
    <div class="hbim-shell">
      <header class="hbim-header">
        <div class="hbim-brand">
          <div class="hbim-emblem" aria-hidden="true">❖</div>
          <div class="hbim-title-wrap">
            <h1 class="hbim-title">${Q("appTitle")}</h1>
            <div class="hbim-subtitle">
              <span>${Q("appSubtitle")}</span>
              <span class="hbim-tag">${Q("institutionTag")}</span>
            </div>
          </div>
        </div>
        <div class="hbim-header-controls">
          <div class="mode-switch" role="group" aria-label="Gezinme Modu">
            <button class="mode-btn active" data-hdr-nav="orbit">${Q("navModeOrbit")}</button>
            <button class="mode-btn" data-hdr-nav="walk">${Q("navModeWalk")}</button>
          </div>
          <button class="hdr-btn" data-toggle="domes" title="28 Kubbe Envanteri">Kubbeler (28)</button>
          <button class="hdr-btn" data-toggle="archpend" title="Kemer, Pandantif ve Gergi Envanteri">Kemer/Pandantif</button>
          <button class="hdr-btn ${e?"":"active"}" data-toggle="left">${Q("toggleLeftPanel")}</button>
          <button class="hdr-btn ${e?"":"active"}" data-toggle="right">${Q("toggleRightPanel")}</button>
          <button class="hdr-btn" data-action="reset-cam">${Q("resetView")}</button>
          <button class="hdr-btn hdr-fs" data-action="fullscreen">${Q("fullscreen")}</button>
        </div>
      </header>

      <div class="visitor-purpose-bar" data-visitor-purpose>
        Bilgilendirme: Bu platform yalnızca tarihî görselleştirme ve sanal gezi amaçlıdır; bilimsel ölçüm amacıyla kullanılmamalıdır.
      </div>

      <main class="hbim-workspace">
        <aside class="hbim-panel hbim-panel-left ${e?"collapsed":""}" data-panel="left"></aside>

        <section class="hbim-viewport" data-viewport>
          <div class="hbim-canvas-host" data-canvas-host></div>
          <div class="isolation-banner hidden" data-iso-banner>
            <span data-iso-text>İzolasyon modu etkin</span>
            <button class="btn-xs heritage" data-iso-exit>${Q("actionExitIsolate")}</button>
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
              <button class="btn-xs" data-fpv-reset>${Q("walkReturnStart")}</button>
              <button class="btn-xs heritage" data-fpv-exit>${Q("walkExitToOrbit")}</button>
            </div>
          </div>

          <div class="loading-overlay" data-loading-overlay>
            <div class="loading-card">
              <h2>${Q("loadingTitle")}</h2>
              <div class="loading-phase" data-load-phase>${Q("loadingSemantic")}</div>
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
  `;const t=s.querySelector('[data-panel="left"]'),n=s.querySelector('[data-panel="right"]'),i=s.querySelector("[data-viewport]"),r=s.querySelector("[data-canvas-host]"),a=s.querySelector("[data-statusbar]"),o=s.querySelector("[data-loading-overlay]"),c=s.querySelector("[data-load-phase]"),l=s.querySelector("[data-load-bar]"),d=s.querySelector("[data-load-pct]"),h=s.querySelector("[data-load-err]"),u=s.querySelector("[data-iso-banner]"),f=s.querySelector("[data-iso-text]"),g=s.querySelector("[data-fpv-crosshair]"),_=s.querySelector("[data-fpv-hover]"),m=s.querySelector("[data-fpv-hud]"),p=s.querySelector("[data-fpv-lock-state]"),v=s.querySelector("[data-fpv-elev]"),y=s.querySelector("[data-fpv-toast]"),b=s.querySelector("[data-touch-dpad]"),S=s.querySelector('[data-toggle="left"]'),A=s.querySelector('[data-toggle="right"]');let T=0;const P=()=>window.innerWidth<=960,M=(U,K)=>{const ye=U==="left"?t:n,Ie=U==="left"?S:A;if(ye.classList.toggle("collapsed",!K),Ie.classList.toggle("active",K),K&&P()){const ze=U==="left"?n:t,ht=U==="left"?A:S;ze.classList.add("collapsed"),ht.classList.remove("active")}setTimeout(()=>I?.handleResize(),220)},x=U=>{y.textContent=U,y.classList.remove("hidden"),window.clearTimeout(T),T=window.setTimeout(()=>y.classList.add("hidden"),2800)},R=new ou,D=new yx(a);let I;const k=new xx(i,(U,K)=>{I?.safeTeleportToPlanPct(U,K)});e&&k.setCollapsed(!0);let z,G,j,H;const ne=(U,K)=>{c.textContent=U,l.style.width=`${K}%`,d.textContent=`${K}%`},re=U=>{s.querySelectorAll("[data-hdr-nav]").forEach(ye=>{ye.classList.toggle("active",ye.dataset.hdrNav===U)});const K=U==="walk";g.classList.toggle("hidden",!K),m.classList.toggle("hidden",!K),b.classList.toggle("hidden",!K),D.updateNavMode(U)},oe=(U,K)=>{u.classList.toggle("hidden",!U),U&&K&&(f.textContent=`İzole Edilen Eleman: ${K}`)};I=new Kt(r,R,{onLoadProgress:(U,K)=>{U==="glb"?ne(Q("loadingGlb"),Math.round(12+K*.82)):ne(Q("loadingParsing"),96)},onSelectionChange:U=>{if(U?.kind==="physical"){z.setSelection(U.pubId,null),G.setSelection(U,I.isIsolated()),k.setSelectedPlanPos(I.getNodePlanPos(U.pubId));const K=R.getDomeLinkedPhysicalById(U.pubId);j?.setSelectedId(K?K.parent_dome_id:U.pubId),H?.setSelectedId(U.pubId),P()&&M("right",!0)}else U?.kind==="subcomponent"||U?.kind==="domeSubcomponent"||U?.kind==="archPendentiveSubcomponent"?(z.setSelection(U.parentId,null),G.setSelection(U,I.isIsolated()),k.setSelectedPlanPos(I.getNodePlanPos(U.parentId)),j?.setSelectedId(U.kind==="domeSubcomponent"?U.parentId:null),H?.setSelectedId(U.kind==="archPendentiveSubcomponent"?U.parentId:null),P()&&M("right",!0)):U?.kind==="overlay"?(z.setSelection(null,U.name),G.setSelection(U,!1),k.setSelectedPlanPos(null),j?.setSelectedId(null),H?.setSelectedId(null),P()&&M("right",!0)):(z.setSelection(null,null),G.setSelection(null,I.isIsolated()),k.setSelectedPlanPos(null),j?.setSelectedId(null),H?.setSelectedId(null))},onCameraPlanUpdate:(U,K,ye,Ie)=>k.updateCameraPlan(U,K,ye,Ie),onTelemetry:U=>D.updateTelemetry(U),onOverlayStateChange:(U,K)=>z?.setOverlaySummary(U,K),onNavModeChange:U=>{re(U),z?.setNavMode(U),U==="walk"&&x(P()?"Sanal Gezi etkin: Sol tuşlarla yürüyün, ekranda sürükleyerek etrafa bakın.":"Sanal Gezi etkin: WASD/Yön ile yürüyün, fare kilidi için sahneye tıklayın.")},onPointerLockChange:U=>{p&&(p.textContent=U?"Fare Kilitli (ESC)":"Fare Kilidi")},onCrosshairHover:U=>{U?(_.textContent=`${U} • E: Seç`,_.classList.remove("hidden")):_.classList.add("hidden")},onToast:U=>x(U),onWalkStatus:U=>{const K=U.lastCollision?` • Engel: ${U.lastCollision}`:"";v.textContent=`${U.floorName}${K}`}});const Ee={fwd:0,back:0,left:0,right:0},Ge=()=>{I.setVirtualWalkInput(Ee.fwd-Ee.back,Ee.right-Ee.left)};b.querySelectorAll("[data-dpad]").forEach(U=>{const K=U.dataset.dpad;if(K==="pick"){U.addEventListener("click",Ie=>{Ie.stopPropagation(),I.pickAtCenterCrosshair()});return}const ye=Ie=>{K==="fwd"?Ee.fwd=Ie:K==="back"?Ee.back=Ie:K==="left"?Ee.left=Ie:K==="right"&&(Ee.right=Ie),U.classList.toggle("pressed",Ie>0),Ge()};U.addEventListener("pointerdown",Ie=>{Ie.preventDefault(),Ie.stopPropagation(),ye(1)}),U.addEventListener("pointerup",Ie=>{Ie.stopPropagation(),ye(0)}),U.addEventListener("pointerleave",()=>ye(0)),U.addEventListener("pointercancel",()=>ye(0))});const q=s.querySelector('[data-toggle="domes"]');j=new Sx(i,{onSelectDome:U=>{I.getNavigationMode()==="walk"&&I.setNavigationMode("orbit"),I.focusDomeCloseUp(U,"outer",!0),P()&&(j.setOpen(!1),q.classList.remove("active"))},onClosePanel:()=>{j.setOpen(!1),q.classList.remove("active")}});const te=s.querySelector('[data-toggle="archpend"]');H=new Tx(i,{onSelectElement:U=>{I.getNavigationMode()==="walk"&&I.setNavigationMode("orbit"),R.getPilotArchPendentiveById(U)?I.focusArchPendentiveCloseUp(U,!0):I.selectById(U,!0),P()&&(H.setOpen(!1),te.classList.remove("active"))},onClosePanel:()=>{H.setOpen(!1),te.classList.remove("active")}}),q.addEventListener("click",()=>{const U=!j.isOpen();U&&H.isOpen()&&(H.setOpen(!1),te.classList.remove("active")),j.setOpen(U),q.classList.toggle("active",U)}),te.addEventListener("click",()=>{const U=!H.isOpen();U&&j.isOpen()&&(j.setOpen(!1),q.classList.remove("active")),H.setOpen(U),te.classList.toggle("active",U)}),z=new bx(t,R,{onNavModeChange:U=>I.setNavigationMode(U),onTourStopSelect:U=>I.teleportToTourStop(U),onWalkResetStart:()=>{I.getNavigationMode()!=="walk"?I.setNavigationMode("walk","main_entrance"):I.resetWalkToStart()},onCameraPreset:U=>I.applyPreset(U),onCategoryToggle:(U,K)=>{I.setCategoryVisibility(U,K),oe(!1)},onAllCategoriesToggle:U=>{I.setAllCategoriesVisibility(U),oe(!1)},onOverlayToggle:(U,K)=>{I.setOverlayVisibility(U,K),oe(!1)},onAllOverlaysToggle:U=>{I.setAllOverlaysVisibility(U),oe(!1)},onSelectPhysical:(U,K)=>I.selectById(U,K),onSelectOverlay:(U,K)=>I.selectOverlayByName(U,K),onCloseMobile:()=>{P()&&M("left",!1)}}),G=new vx(n,R,{onFocus:()=>I.focusSelected(),onToggleIsolate:()=>{const U=I.toggleIsolateSelected(),K=I.getSelectedTarget(),ye=K?.kind==="physical"?K.record.name:K?.kind==="subcomponent"||K?.kind==="domeSubcomponent"||K?.kind==="archPendentiveSubcomponent"?`${K.parentRecord.name} › ${K.subcomponent.name_tr}`:void 0;return oe(U,ye),U},onClearSelection:()=>{I.exitIsolation(),oe(!1),I.clearSelection()},onSelectSubcomponent:(U,K=!1)=>I.selectSubcomponent(U,K),onSelectParentColumn:(U=!1)=>I.selectParentOfSubcomponent(U),onJumpToColumn:U=>{if(U==="C08_Detailed"){I.applyPreset("detail_c08_pilot");const K=R.getByName("C08_Detailed");K&&I.selectById(K.pub_id,!1)}else I.focusColumnCloseUp(U)},onSelectDomeSubcomponent:(U,K=!1)=>I.selectDomeSubcomponent(U,K),onSelectPhysicalById:(U,K=!1)=>I.selectById(U,K),onSelectOverlayByName:(U,K=!1)=>I.selectOverlayByName(U,K),onFocusDomeView:(U,K,ye=!0)=>I.focusDomeCloseUp(U,K,ye),onOpenDomeInventory:()=>{H.setOpen(!1),te.classList.remove("active"),j.setOpen(!0),q.classList.add("active")},onSelectArchPendentiveSubcomponent:(U,K=!1)=>I.selectArchPendentiveSubcomponent(U,K),onFocusArchPendentiveCloseUp:(U,K=!0)=>I.focusArchPendentiveCloseUp(U,K),onOpenArchPendentiveInventory:()=>{j.setOpen(!1),q.classList.remove("active"),H.setOpen(!0),te.classList.add("active")},onCloseMobile:()=>{P()&&M("right",!1)}}),s.querySelectorAll("[data-hdr-nav]").forEach(U=>{U.addEventListener("click",()=>I.setNavigationMode(U.dataset.hdrNav))}),s.querySelector("[data-fpv-reset]")?.addEventListener("click",()=>I.resetWalkToStart()),s.querySelector("[data-fpv-exit]")?.addEventListener("click",()=>I.setNavigationMode("orbit")),S.addEventListener("click",()=>M("left",t.classList.contains("collapsed"))),A.addEventListener("click",()=>M("right",n.classList.contains("collapsed"))),s.querySelector('[data-action="reset-cam"]')?.addEventListener("click",()=>{I.exitIsolation(),oe(!1),I.applyPreset("diag_ne")});const pe=s.querySelector('[data-action="fullscreen"]');pe?.addEventListener("click",async()=>{document.fullscreenElement?await document.exitFullscreen().catch(()=>{}):await document.documentElement.requestFullscreen().catch(()=>{})}),document.addEventListener("fullscreenchange",()=>{pe&&(pe.textContent=document.fullscreenElement?Q("exitFullscreen"):Q("fullscreen")),I.handleResize()}),s.querySelector("[data-iso-exit]")?.addEventListener("click",()=>{I.exitIsolation(),oe(!1),G.setIsolated(!1)});const ae=async()=>{h.style.display="none";try{ne(Q("loadingSemantic"),8);const U=await R.load("./data/visitor_index.json");await R.loadCourtyardColumnsHeritage("./data/visitor_columns.json");const K=await R.loadCourtyardDomesHeritage("./data/visitor_domes.json");K&&j.setData(K);const ye=await R.loadCourtyardArchesPendentivesHeritage("./data/visitor_arches_pendentives.json");ye&&H.setData(ye),k.setPlanData(U.minimap_plan),z.initialize(),G.render(),ne(Q("loadingGlb"),14);const Ie=await I.loadModel("./models/courtyard_visitor.glb");ne(`Hazır: ${Ie.physicalCount} Eleman + ${Ie.overlayCount} Süsleme`,100),setTimeout(()=>o.classList.add("hidden"),260)}catch(U){const K=U instanceof Error?U.message:String(U);h.style.display="block",h.innerHTML=`
        <div><strong>${Q("loadingFailed")}</strong></div>
        <div class="mono" style="margin:6px 0;">${K}</div>
        <button class="btn-xs heritage" data-retry>${Q("retryLoad")}</button>
      `,h.querySelector("[data-retry]")?.addEventListener("click",()=>void ae())}};await ae()}Ex();
