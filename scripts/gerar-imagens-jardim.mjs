import sharp from 'sharp';
import path from 'node:path';

const OUT_DIR = path.resolve('public/images/blog');
const W = 1200;
const H = 800;

async function saveSvgAsJpg(filename, svgContent) {
  const outPath = path.join(OUT_DIR, filename);
  await sharp(Buffer.from(svgContent)).jpeg({ quality: 88 }).toFile(outPath);
  console.log(`Gerada: ${outPath}`);
}

const svgPlantasCapa = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8f5ef"/><stop offset="100%" stop-color="#ebe4d8"/></linearGradient>
    <linearGradient id="sunbeam" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fffdf7" stop-opacity="0.72"/><stop offset="100%" stop-color="#fffdf7" stop-opacity="0"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d6be9f"/><stop offset="100%" stop-color="#bfa17d"/></linearGradient>
    <linearGradient id="terracotta" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#c97a57"/><stop offset="60%" stop-color="#b86b4b"/><stop offset="100%" stop-color="#965136"/></linearGradient>
    <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f5f2ec"/><stop offset="100%" stop-color="#ded8cd"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#wall)"/>
  <rect y="630" width="1200" height="170" fill="url(#floor)"/>
  <rect y="618" width="1200" height="14" fill="#efe9df"/>
  <rect x="70" y="70" width="310" height="440" rx="4" fill="#dfeae3" stroke="#c8c0b3" stroke-width="10"/>
  <rect x="85" y="85" width="135" height="200" fill="#eef5f0"/><rect x="230" y="85" width="135" height="200" fill="#e8f1eb"/>
  <rect x="85" y="295" width="135" height="200" fill="#e6efe9"/><rect x="230" y="295" width="135" height="200" fill="#dfeae3"/>
  <polygon points="380,80 940,280 940,800 320,800" fill="url(#sunbeam)"/>
  <rect x="740" y="210" width="350" height="18" rx="3" fill="#a8845e"/>
  <rect x="770" y="228" width="14" height="26" fill="#7c6043"/><rect x="1046" y="228" width="14" height="26" fill="#7c6043"/>
  <path d="M855 135 H945 L933 210 H867 Z" fill="url(#terracotta)"/>
  <path d="M875 150 Q830 220 825 320 Q820 390 835 440" fill="none" stroke="#364D3E" stroke-width="5" stroke-linecap="round"/>
  <path d="M915 150 Q960 230 950 340 Q945 400 960 455" fill="none" stroke="#476652" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="855" cy="128" rx="22" ry="14" fill="#364D3E" transform="rotate(-25 855 128)"/>
  <ellipse cx="895" cy="118" rx="24" ry="15" fill="#4c6e58" transform="rotate(10 895 118)"/>
  <ellipse cx="935" cy="130" rx="22" ry="14" fill="#364D3E" transform="rotate(28 935 130)"/>
  <ellipse cx="835" cy="245" rx="20" ry="13" fill="#4c6e58" transform="rotate(-30 835 245)"/>
  <ellipse cx="818" cy="305" rx="21" ry="13" fill="#364D3E" transform="rotate(20 818 305)"/>
  <ellipse cx="832" cy="375" rx="19" ry="12" fill="#587d65" transform="rotate(-18 832 375)"/>
  <ellipse cx="952" cy="260" rx="20" ry="13" fill="#364D3E" transform="rotate(25 952 260)"/>
  <ellipse cx="962" cy="335" rx="20" ry="12" fill="#4c6e58" transform="rotate(-20 962 335)"/>
  <ellipse cx="470" cy="725" rx="95" ry="18" fill="#000" opacity="0.12"/>
  <path d="M395 540 H545 L525 720 H415 Z" fill="url(#ceramic)" stroke="#cfc8bc" stroke-width="2"/>
  <ellipse cx="470" cy="540" rx="75" ry="13" fill="#6b5542"/>
  <path d="M465 540 Q420 430 355 350" fill="none" stroke="#2d4234" stroke-width="7" stroke-linecap="round"/>
  <path d="M470 540 Q470 400 475 290" fill="none" stroke="#364D3E" stroke-width="7" stroke-linecap="round"/>
  <path d="M480 540 Q545 430 600 365" fill="none" stroke="#364D3E" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="350" cy="340" rx="64" ry="46" fill="#364D3E" transform="rotate(-32 350 340)"/>
  <ellipse cx="475" cy="278" rx="68" ry="50" fill="#44624e" transform="rotate(6 475 278)"/>
  <ellipse cx="602" cy="358" rx="62" ry="44" fill="#2e4436" transform="rotate(28 602 358)"/>
  <ellipse cx="405" cy="435" rx="52" ry="36" fill="#4f705a" transform="rotate(-18 405 435)"/>
  <ellipse cx="545" cy="445" rx="50" ry="35" fill="#364D3E" transform="rotate(18 545 445)"/>
  <rect x="700" y="535" width="410" height="24" rx="3" fill="#9c7a56"/>
  <rect x="730" y="559" width="16" height="145" fill="#7c5f41"/><rect x="1064" y="559" width="16" height="145" fill="#7c5f41"/>
  <path d="M770 445 H860 L848 535 H782 Z" fill="url(#terracotta)"/>
  <path d="M808 445 Q790 365 775 305" fill="none" stroke="#2c4033" stroke-width="5"/>
  <path d="M818 445 Q825 355 835 290" fill="none" stroke="#364D3E" stroke-width="5"/>
  <ellipse cx="782" cy="375" rx="16" ry="9" fill="#364D3E" transform="rotate(-25 782 375)"/>
  <ellipse cx="775" cy="330" rx="16" ry="9" fill="#486953" transform="rotate(-25 775 330)"/>
  <ellipse cx="828" cy="360" rx="16" ry="9" fill="#364D3E" transform="rotate(20 828 360)"/>
  <ellipse cx="834" cy="315" rx="16" ry="9" fill="#486953" transform="rotate(20 834 315)"/>
  <path d="M962 590 H1058 L1046 720 H974 Z" fill="#364D3E"/>
  <path d="M990 590 Q978 465 988 380 Q1002 465 1002 590 Z" fill="#52755e" stroke="#d8cfa8" stroke-width="2"/>
  <path d="M1010 590 Q1010 435 1016 345 Q1028 435 1025 590 Z" fill="#3d5947" stroke="#d8cfa8" stroke-width="2"/>
  <path d="M1028 590 Q1045 480 1044 405 Q1050 485 1040 590 Z" fill="#5b8068" stroke="#d8cfa8" stroke-width="2"/>
</svg>`;

const svgDrenagemVaso = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="800" fill="#faf8f5"/>
  <rect x="40" y="40" width="1120" height="720" rx="8" fill="#ffffff" stroke="#e7e1d8" stroke-width="2"/>
  <text x="600" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#333533">MONTAGEM EM CAMADAS: DRENAGEM IDEAL DO VASO</text>
  <line x1="360" y1="122" x2="840" y2="122" stroke="#B86B4B" stroke-width="3"/>
  <path d="M460 280 Q435 200 390 165" fill="none" stroke="#364D3E" stroke-width="7" stroke-linecap="round"/>
  <path d="M475 280 Q475 185 480 140" fill="none" stroke="#486953" stroke-width="7" stroke-linecap="round"/>
  <path d="M490 280 Q530 205 565 170" fill="none" stroke="#364D3E" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="385" cy="162" rx="44" ry="26" fill="#364D3E" transform="rotate(-26 385 162)"/>
  <ellipse cx="480" cy="136" rx="46" ry="28" fill="#4c6e58" transform="rotate(5 480 136)"/>
  <ellipse cx="568" cy="168" rx="44" ry="26" fill="#364D3E" transform="rotate(26 568 168)"/>
  <path d="M290 270 H660 L615 675 H335 Z" fill="#f3eee6" stroke="#B86B4B" stroke-width="10" stroke-linejoin="round"/>
  <path d="M304 295 H646 L626 485 H324 Z" fill="#6b5341"/>
  <path d="M324 485 H626 L622 515 H328 Z" fill="#dfd9cf" stroke="#8a8278" stroke-width="2" stroke-dasharray="8 5"/>
  <path d="M328 515 H622 L606 660 H344 Z" fill="#efeae2"/>
  ${[[375,555],[425,550],[475,558],[525,550],[575,556],[365,600],[415,596],[465,604],[518,598],[570,602],[385,640],[440,638],[495,642],[552,638]].map(([cx,cy])=>`<ellipse cx="${cx}" cy="${cy}" rx="22" ry="16" fill="#a86d4c" stroke="#855338" stroke-width="2"/>`).join('')}
  <rect x="425" y="665" width="24" height="22" fill="#ffffff"/><rect x="505" y="665" width="24" height="22" fill="#ffffff"/>
  <g font-family="Arial, sans-serif">
    <line x1="640" y1="380" x2="720" y2="380" stroke="#364D3E" stroke-width="2.5"/><text x="740" y="375" font-size="20" font-weight="bold" fill="#333533">1. Substrato Leve e Aerado</text><text x="740" y="402" font-size="16" fill="#66615b">Terra vegetal + fibra de coco, pinus ou perlita</text>
    <line x1="625" y1="500" x2="720" y2="500" stroke="#B86B4B" stroke-width="2.5"/><text x="740" y="495" font-size="20" font-weight="bold" fill="#333533">2. Manta Geotêxtil (Bidim)</text><text x="740" y="522" font-size="16" fill="#66615b">Filtra a água e impede que a terra entupa o fundo</text>
    <line x1="615" y1="595" x2="720" y2="595" stroke="#364D3E" stroke-width="2.5"/><text x="740" y="590" font-size="20" font-weight="bold" fill="#333533">3. Argila Expandida (3 a 5 cm)</text><text x="740" y="617" font-size="16" fill="#66615b">Leve, evita peso excessivo e oxigena as raízes</text>
    <line x1="535" y1="685" x2="720" y2="685" stroke="#B86B4B" stroke-width="2.5"/><text x="740" y="680" font-size="20" font-weight="bold" fill="#333533">4. Furos de Escoamento Livres</text><text x="740" y="707" font-size="16" fill="#66615b">Escoar sempre o excesso do prato após 15 min</text>
  </g>
</svg>`;

const svgJardimVerticalCapa = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="670" fill="#f5f1ea"/>
  <rect y="670" width="1200" height="130" fill="#cfc5b7"/><rect y="656" width="1200" height="14" fill="#e6dfd4"/>
  <rect x="275" y="95" width="660" height="500" rx="6" fill="#000" opacity="0.12"/>
  <rect x="260" y="80" width="660" height="500" rx="6" fill="#e8e2d7" stroke="#c8bfb2" stroke-width="3"/>
  ${[125,195,265,335,405,475,535].map((y)=>`<rect x="280" y="${y}" width="620" height="22" rx="3" fill="#a57c55" stroke="#8c6744" stroke-width="1.5"/>`).join('')}
  <rect x="305" y="95" width="20" height="470" rx="3" fill="#8c6744"/><rect x="855" y="95" width="20" height="470" rx="3" fill="#8c6744"/>
  ${[[390,185,'#B86B4B'],[590,185,'#B86B4B'],[785,185,'#B86B4B'],[390,325,'#9d583c'],[590,325,'#9d583c'],[785,325,'#9d583c'],[390,465,'#B86B4B'],[590,465,'#B86B4B'],[785,465,'#B86B4B']].map(([cx,cy,potColor],idx)=>`
    <g>
      <ellipse cx="${cx-34}" cy="${cy-22}" rx="34" ry="22" fill="#364D3E" transform="rotate(-22 ${cx-34} ${cy-22})"/>
      <ellipse cx="${cx+34}" cy="${cy-22}" rx="34" ry="22" fill="#496a55" transform="rotate(22 ${cx+34} ${cy-22})"/>
      <ellipse cx="${cx}" cy="${cy-34}" rx="38" ry="26" fill="#567a63"/>
      ${idx%2===0?`<path d="M${cx-15} ${cy+15} Q${cx-35} ${cy+65} ${cx-22} ${cy+105}" fill="none" stroke="#496a55" stroke-width="5" stroke-linecap="round"/><ellipse cx="${cx-28}" cy="${cy+65}" rx="15" ry="10" fill="#364D3E"/>`:''}
      <path d="M${cx-52} ${cy-4} H${cx+52} Q${cx+46} ${cy+46} ${cx} ${cy+46} Q${cx-46} ${cy+46} ${cx-52} ${cy-4} Z" fill="${potColor}"/>
    </g>`).join('')}
  <rect x="340" y="625" width="500" height="20" rx="4" fill="#9c7550"/>
  <rect x="380" y="645" width="16" height="95" fill="#78583a"/><rect x="784" y="645" width="16" height="95" fill="#78583a"/>
</svg>`;

const svgJardimVerticalTecnico = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="800" fill="#faf8f5"/>
  <rect x="40" y="40" width="1120" height="720" rx="8" fill="#ffffff" stroke="#e7e1d8" stroke-width="2"/>
  <text x="600" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="27" font-weight="bold" fill="#333533">CORTE LATERAL: PROTEÇÃO CONTRA UMIDADE E INFILTRAÇÃO</text>
  <line x1="330" y1="120" x2="870" y2="120" stroke="#364D3E" stroke-width="3"/>
  <rect x="150" y="175" width="130" height="490" fill="#e5dfd6" stroke="#bfb7ab" stroke-width="2"/>
  <rect x="280" y="175" width="18" height="490" fill="#364D3E"/>
  <rect x="298" y="235" width="46" height="22" fill="#7a746c"/><rect x="298" y="545" width="46" height="22" fill="#7a746c"/>
  <path d="M321 310 V490" stroke="#4a88a8" stroke-width="3" stroke-dasharray="8 6"/>
  <rect x="344" y="185" width="26" height="460" rx="4" fill="#9c7550"/>
  <path d="M370 250 H485 L470 345 H370 Z" fill="#B86B4B"/><ellipse cx="435" cy="235" rx="52" ry="26" fill="#364D3E"/>
  <path d="M370 430 H485 L470 525 H370 Z" fill="#B86B4B"/><ellipse cx="435" cy="415" rx="52" ry="26" fill="#4c6e58"/>
  <rect x="150" y="665" width="430" height="24" fill="#cfc5b7"/>
  <path d="M365 635 H495 L485 665 H375 Z" fill="#dfd9cf" stroke="#8a8278" stroke-width="2"/>
  <g font-family="Arial, sans-serif">
    <line x1="289" y1="205" x2="580" y2="205" stroke="#364D3E" stroke-width="2.5"/><text x="600" y="200" font-size="20" font-weight="bold" fill="#333533">1. Barreira Impermeável na Parede</text><text x="600" y="226" font-size="16" fill="#66615b">2 a 3 demãos de membrana acrílica ou revestimento cerâmico</text>
    <line x1="321" y1="365" x2="580" y2="365" stroke="#4a88a8" stroke-width="2.5"/><text x="600" y="360" font-size="20" font-weight="bold" fill="#333533">2. Afastamento Físico de 2 a 3 cm</text><text x="600" y="386" font-size="16" fill="#66615b">Espaçadores criam circulação de ar e evitam mofo atrás do painel</text>
    <line x1="482" y1="480" x2="580" y2="480" stroke="#B86B4B" stroke-width="2.5"/><text x="600" y="475" font-size="20" font-weight="bold" fill="#333533">3. Distribuição Hidrológica Inteligente</text><text x="600" y="501" font-size="16" fill="#66615b">Espécies mais resistentes à seca no topo; mais úmidas na base</text>
    <line x1="490" y1="650" x2="580" y2="650" stroke="#364D3E" stroke-width="2.5"/><text x="600" y="645" font-size="20" font-weight="bold" fill="#333533">4. Recuo de 30 cm Acima do Piso + Calha</text><text x="600" y="671" font-size="16" fill="#66615b">Facilita a limpeza e protege pisos internos contra gotejamento</text>
  </g>
</svg>`;

const svgGramadoCapa = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e9f1ec"/><stop offset="100%" stop-color="#f8f5ef"/></linearGradient>
    <linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5d8568"/><stop offset="50%" stop-color="#486b53"/><stop offset="100%" stop-color="#364D3E"/></linearGradient>
  </defs>
  <rect width="1200" height="420" fill="url(#sky)"/>
  <circle cx="980" cy="130" r="68" fill="#f7e6c4" opacity="0.85"/>
  <rect x="130" y="185" width="540" height="235" fill="#f4f0e8" stroke="#dcd5c9" stroke-width="3"/>
  <rect x="110" y="168" width="580" height="22" fill="#c7beb0"/>
  <rect x="190" y="240" width="170" height="180" fill="#dfeae3" stroke="#8c6744" stroke-width="6"/>
  <rect x="420" y="240" width="190" height="180" fill="#dfeae3" stroke="#8c6744" stroke-width="6"/>
  <ellipse cx="920" cy="395" rx="220" ry="60" fill="#3f5c49"/>
  <circle cx="830" cy="355" r="55" fill="#364D3E"/><circle cx="920" cy="340" r="68" fill="#4c6e58"/><circle cx="1020" cy="360" r="50" fill="#364D3E"/>
  <rect y="415" width="1200" height="385" fill="url(#lawn)"/>
  <polygon points="0,460 1200,460 1200,520 0,520" fill="#ffffff" opacity="0.06"/>
  <polygon points="0,585 1200,585 1200,655 0,655" fill="#ffffff" opacity="0.06"/>
  ${[[320,475,75,22],[390,540,92,26],[475,620,110,32],[580,715,130,38]].map(([cx,cy,rx,ry])=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#dfd9cf" stroke="#c8c0b3" stroke-width="3"/>`).join('')}
</svg>`;

const svgGramadoRegraCorte = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="800" fill="#faf8f5"/>
  <rect x="40" y="40" width="1120" height="720" rx="8" fill="#ffffff" stroke="#e7e1d8" stroke-width="2"/>
  <text x="600" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="27" font-weight="bold" fill="#333533">REGRA DE UM TERÇO (1/3): ALTURA CORRETA DE CORTE DO GRAMADO</text>
  <line x1="330" y1="120" x2="870" y2="120" stroke="#364D3E" stroke-width="3"/>
  <rect x="95" y="170" width="465" height="530" rx="6" fill="#eef2ef" stroke="#cfdcd3" stroke-width="2"/>
  <text x="327" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#364D3E">CORTE CORRETO (MÁXIMO 1/3)</text>
  <rect x="135" y="510" width="385" height="150" rx="4" fill="#7a5e47"/>
  ${[185,245,305,365,425,475].map((x)=>`<path d="M${x} 510 Q${x-12} 570 ${x+5} 635" stroke="#d9c8b4" stroke-width="2.5" fill="none"/><path d="M${x-10} 510 Q${x-14} 400 ${x-6} 310" stroke="#364D3E" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M${x+8} 510 Q${x+14} 410 ${x+10} 320" stroke="#4c6e58" stroke-width="8" stroke-linecap="round" fill="none"/>`).join('')}
  <line x1="125" y1="375" x2="530" y2="375" stroke="#364D3E" stroke-width="3" stroke-dasharray="10 6"/>
  <text x="327" y="362" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#364D3E">Remove só 1/3 superior • Mantém 3 a 5 cm</text>
  <text x="327" y="684" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#333533">Raízes profundas, solo sombreado e sem ervas daninhas</text>
  <rect x="640" y="170" width="465" height="530" rx="6" fill="#fdf6f3" stroke="#ead4c9" stroke-width="2"/>
  <text x="872" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#9a5236">CORTE RASPADO (ERRO COMUM)</text>
  <rect x="680" y="510" width="385" height="150" rx="4" fill="#8f6f56"/>
  ${[730,790,850,910,970,1020].map((x)=>`<path d="M${x} 510 Q${x-6} 538 ${x+3} 558" stroke="#d9c8b4" stroke-width="2" fill="none"/><path d="M${x-8} 510 L${x-10} 472" stroke="#9e8c52" stroke-width="8" stroke-linecap="round"/><path d="M${x+8} 510 L${x+10} 475" stroke="#b09b58" stroke-width="8" stroke-linecap="round"/>`).join('')}
  <line x1="670" y1="470" x2="1075" y2="470" stroke="#B86B4B" stroke-width="3" stroke-dasharray="10 6"/>
  <text x="872" y="455" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#9a5236">Corte rente ao chão • Queima solar no solo</text>
  <text x="872" y="684" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#5a463e">Raízes rasas, falhas amareladas e invasão de mato</text>
</svg>`;

const svgFerramentasJardinagemCapa = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="800" fill="#d4af88"/>
  <rect x="85" y="75" width="1030" height="650" rx="10" fill="#faf7f1" stroke="#e2dad0" stroke-width="4"/>
  <g transform="translate(215, 210)">
    <rect x="-16" y="180" width="32" height="145" rx="14" fill="#9c6b49"/><circle cx="0" cy="300" r="6" fill="#faf7f1"/>
    <rect x="-8" y="130" width="16" height="55" fill="#7d848a"/>
    <path d="M-54 135 Q-58 35 0 -10 Q58 35 54 135 Z" fill="#364D3E" stroke="#283a2e" stroke-width="3"/>
  </g>
  <g transform="translate(405, 210)">
    <rect x="-16" y="180" width="32" height="145" rx="14" fill="#9c6b49"/><circle cx="0" cy="300" r="6" fill="#faf7f1"/>
    <rect x="-7" y="120" width="14" height="65" fill="#7d848a"/>
    <path d="M-38 120 H38 M-38 120 V15 M0 120 V5 M38 120 V15" fill="none" stroke="#364D3E" stroke-width="12" stroke-linecap="round"/>
  </g>
  <g transform="translate(625, 365) rotate(-14)">
    <path d="M-48 20 Q-65 110 -38 185" fill="none" stroke="#B86B4B" stroke-width="24" stroke-linecap="round"/>
    <path d="M42 20 Q62 110 36 185" fill="none" stroke="#B86B4B" stroke-width="24" stroke-linecap="round"/>
    <path d="M-32 25 Q-35 -95 14 -140 Q32 -75 10 25 Z" fill="#cfd4d8" stroke="#6c737a" stroke-width="3"/>
    <path d="M26 25 Q45 -55 2 -105 Q-8 -45 -10 25 Z" fill="#9aa1a8" stroke="#5b6168" stroke-width="3"/>
    <circle cx="0" cy="18" r="12" fill="#333533"/>
  </g>
  <g transform="translate(915, 395)">
    <path d="M-75 30 L-205 -95" stroke="#364D3E" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="45" cy="40" rx="52" ry="62" fill="none" stroke="#364D3E" stroke-width="12"/>
    <path d="M-85 -35 H55 L70 135 H-98 Z" fill="#364D3E"/>
    <ellipse cx="-15" cy="-35" rx="70" ry="14" fill="#4b6b56"/>
  </g>
  <g transform="translate(945, 195)">
    <circle cx="0" cy="0" r="68" fill="#B86B4B"/><circle cx="0" cy="0" r="54" fill="#5e493a"/>
    <ellipse cx="-18" cy="-12" rx="28" ry="16" fill="#4c6e58" transform="rotate(-25 -18 -12)"/>
    <ellipse cx="22" cy="-8" rx="28" ry="16" fill="#364D3E" transform="rotate(20 22 -8)"/>
    <ellipse cx="0" cy="18" rx="26" ry="15" fill="#5a7f67"/>
  </g>
</svg>`;

const svgTesouraConservacao = `<svg width="${W}" height="${H}" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="800" fill="#faf8f5"/>
  <rect x="40" y="40" width="1120" height="720" rx="8" fill="#ffffff" stroke="#e7e1d8" stroke-width="2"/>
  <text x="600" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="27" font-weight="bold" fill="#333533">ROTINA DE 2 MINUTOS: CONSERVAÇÃO DAS FERRAMENTAS DE JARDIM</text>
  <line x1="320" y1="120" x2="880" y2="120" stroke="#B86B4B" stroke-width="3"/>
  ${[
    { x: 95, y: 185, num: '1', title: 'Remoção de Terra e Secagem', desc1: 'Escove resíduos úmidos de pás e enxadas', desc2: 'e seque com pano antes de guardar.', color: '#364D3E' },
    { x: 625, y: 185, num: '2', title: 'Assepsia com Álcool 70%', desc1: 'Limpe as lâminas de poda entre plantas', desc2: 'para evitar transmitir fungos e bactérias.', color: '#B86B4B' },
    { x: 95, y: 450, num: '3', title: 'Lubrificação do Eixo', desc1: 'Aplique 1 gota de óleo mineral na mola', desc2: 'e no parafuso central contra oxidação.', color: '#B86B4B' },
    { x: 625, y: 450, num: '4', title: 'Afiação do Fio Bypass', desc1: 'Mantenha o bisel afiado para cortes limpos', desc2: 'que cicatrizam rápido sem esmagar o caule.', color: '#364D3E' },
  ].map((c)=>`
    <g>
      <rect x="${c.x}" y="${c.y}" width="480" height="210" rx="6" fill="#faf8f5" stroke="#e7e1d8" stroke-width="2"/>
      <rect x="${c.x}" y="${c.y}" width="8" height="210" fill="${c.color}"/>
      <circle cx="${c.x+56}" cy="${c.y+62}" r="26" fill="${c.color}"/>
      <text x="${c.x+56}" y="${c.y+71}" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#ffffff">${c.num}</text>
      <text x="${c.x+102}" y="${c.y+68}" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#333533">${c.title}</text>
      <text x="${c.x+102}" y="${c.y+118}" font-family="Arial, sans-serif" font-size="17" fill="#5a5550">${c.desc1}</text>
      <text x="${c.x+102}" y="${c.y+146}" font-family="Arial, sans-serif" font-size="17" fill="#5a5550">${c.desc2}</text>
    </g>`).join('')}
</svg>`;

await saveSvgAsJpg('jardim_plantas_apartamento_capa.jpg', svgPlantasCapa);
await saveSvgAsJpg('jardim_drenagem_vaso.jpg', svgDrenagemVaso);
await saveSvgAsJpg('jardim_vertical_varanda_capa.jpg', svgJardimVerticalCapa);
await saveSvgAsJpg('jardim_vertical_impermeabilizacao.jpg', svgJardimVerticalTecnico);
await saveSvgAsJpg('jardim_gramado_cuidados_capa.jpg', svgGramadoCapa);
await saveSvgAsJpg('jardim_gramado_regra_corte.jpg', svgGramadoRegraCorte);
await saveSvgAsJpg('jardim_ferramentas_essenciais_capa.jpg', svgFerramentasJardinagemCapa);
await saveSvgAsJpg('jardim_tesoura_poda_detalhe.jpg', svgTesouraConservacao);
console.log('8 ilustrações geradas com sucesso!');
