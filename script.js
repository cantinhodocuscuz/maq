// Carrega produtos do localStorage ou usa padrão
let produtos = JSON.parse(localStorage.getItem('produtos')) || [
  { name: "Batom Matte", price: "29.90", image: "imagem/Batom Matte.jfif", descricao: "Batom matte de longa duração, cor intensa e acabamento aveludado." },
  { name: "Base Líquida", price: "49.90", image: "imagem/Base Líquida.jfif", descricao: "Base líquida para cobertura uniforme e natural." },
  { name: "Máscara de Cílios", price: "39.90", image: "imagem/Máscara de Cílios.jfif", descricao: "Máscara para cílios com efeito volumoso e alongado." },
  { name: "Delineador", price: "24.90", image: "imagem/Delineador Líquido.jfif", descricao: "Delineador líquido de alta precisão e secagem rápida." },
  { name: "Blush Rosado", price: "34.90", image: "imagem/Blush Rosado.jfif", descricao: "Blush rosado para um toque saudável e natural." },
  { name: "Pó Compacto", price: "27.90", image: "imagem/Pó Compacto.jfif", descricao: "Pó compacto para acabamento matte e controle de brilho." },
  { name: "Paleta de Sombras", price: "59.90", image: "imagem/Paleta de Sombras.jfif", descricao: "Paleta com cores versáteis para diversas combinações." },
  { name: "Iluminador", price: "32.90", image: "imagem/Iluminador Facial.jfif", descricao: "Iluminador facial para realçar pontos de luz no rosto." },
  { name: "Primer Facial", price: "44.90", image: "imagem/Primer Facial.jfif", descricao: "Primer facial para preparar e suavizar a pele." },
  { name: "Gloss Labial", price: "19.90", image: "imagem/Gloss Labial.jfif", descricao: "Gloss labial com brilho intenso e efeito hidratante." },
  { name: "Corretivo", price: "28.90", image: "imagem/Corretivo Líquido.jfif", descricao: "Corretivo líquido para cobrir imperfeições e olheiras." },
  { name: "Fixador de Maquiagem", price: "36.90", image: "imagem/Fixador de Maquiagem.jfif", descricao: "Fixador para prolongar a duração da maquiagem." },
  { name: "Lápis de Olho", price: "21.90", image: "imagem/Lápis de Olho.jfif", descricao: "Lápis de olho macio e pigmentado para destacar o olhar." },
  { name: "Sérum Facial", price: "55.90", image: "imagem/Sérum Facial.jfif", descricao: "Sérum facial para hidratação e revitalização da pele." },
  { name: "Esponja de Maquiagem", price: "14.90", image: "imagem/Esponja de Maquiagem.jfif", descricao: "Esponja para aplicação uniforme de produtos líquidos e cremosos." },
  { name: "Pincel Kabuki", price: "22.90", image: "imagem/Kit de Pincéis.jfif", descricao: "Pincel kabuki ideal para base e pó." },
  { name: "Contorno Facial", price: "38.90", image: "imagem/Bronzer.jfif", descricao: "Bronzer para contorno facial e efeito bronzeado." },
  { name: "Água Micelar", price: "26.90", image: "imagem/Água Micelar.jfif", descricao: "Água micelar para limpeza suave e remoção de maquiagem." },
  { name: "Lenço Demaquilante", price: "18.90", image: "imagem/Demaquilante.jfif", descricao: "Lenço demaquilante prático para uso diário." },
  { name: "Lip Tint", price: "25.90", image: "imagem/Batom Líquido.jfif", descricao: "Lip tint para cor natural e duradoura nos lábios." }
];

const ADMIN_PASSWORD = "maquiagem123";
let adminAutenticado = false;
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

const grid = document.querySelector('.grid');
const adminBtn = document.querySelector('.footer #adminBtn');
const adminView = document.getElementById('adminView');
const closeAdmin = document.getElementById('closeAdmin');
const addProduct = document.getElementById('addProduct');
const pName = document.getElementById('pName');
const pPrice = document.getElementById('pPrice');
const pImage = document.getElementById('pImage');
const adminList = document.getElementById('adminList');
const searchInput = document.getElementById('searchInput');
const carrinhoBtn = document.getElementById('carrinhoBtn');
const carrinhoView = document.getElementById('carrinhoView');
const carrinhoList = document.getElementById('carrinhoList');
const fecharCarrinho = document.getElementById('fecharCarrinho');

// Salva produtos no localStorage
function salvarProdutos() {
  localStorage.setItem('produtos', JSON.stringify(produtos));
}

// Exibe produtos no catálogo
function renderCatalog() {
  grid.innerHTML = '';
  const termo = searchInput.value.trim().toLowerCase();
  produtos
    .filter(p => p.name.toLowerCase().includes(termo))
    .forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">R$ ${p.price}</p>
        <button class="addToCartBtn" data-idx="${idx}">Selecionar</button>
      `;
      grid.appendChild(card);
    });
  document.querySelectorAll('.addToCartBtn').forEach(btn => {
    btn.onclick = () => {
      const idx = btn.dataset.idx;
      carrinho.push(produtos[idx]);
      localStorage.setItem('carrinho', JSON.stringify(carrinho));
      alert(`Produto adicionado ao carrinho: ${produtos[idx].name}`);
      // Aqui você pode abrir o carrinho ou atualizar o ícone
    };
  });
}

// Exibe produtos no painel admin
function renderAdminList() {
  adminList.innerHTML = '';
  produtos.forEach((p, idx) => {
    const item = document.createElement('div');
    item.className = 'adminItem';
    item.innerHTML = `
      <img src="${p.image}" style="width:72px;height:56px;object-fit:cover;border-radius:8px">
      <div style="flex:1">
        <strong>${p.name}</strong>
        <div class="small">R$ ${p.price}</div>
      </div>
      <button class="btn edit">Editar</button>
      <button class="btn remove" style="background:transparent;color:var(--accent);border:1px solid rgba(255,255,255,0.04)">Remover</button>
    `;
    item.querySelector('.edit').onclick = () => {
      pName.value = p.name;
      pPrice.value = p.price;
      pImage.value = p.image;
      addProduct.textContent = "Atualizar";
      addProduct.dataset.editIdx = idx;
    };
    item.querySelector('.remove').onclick = () => {
      produtos.splice(idx, 1);
      salvarProdutos();
      renderCatalog();
      renderAdminList();
    };
    adminList.appendChild(item);
  });
}

// Adiciona ou atualiza produto
addProduct.onclick = () => {
  const name = pName.value.trim();
  const price = pPrice.value.trim();
  const image = pImage.value.trim();
  if (!name || !price || !image) {
    alert("Preencha todos os campos!");
    return;
  }
  if (addProduct.dataset.editIdx) {
    // Atualizar
    const idx = addProduct.dataset.editIdx;
    produtos[idx] = { name, price, image };
    addProduct.textContent = "Adicionar";
    delete addProduct.dataset.editIdx;
  } else {
    // Adicionar novo
    produtos.push({ name, price, image });
  }
  salvarProdutos();
  pName.value = "";
  pPrice.value = "";
  pImage.value = "";
  renderCatalog();
  renderAdminList();
};

// Busca
searchInput.oninput = renderCatalog;

// Senha para acessar painel admin
function solicitarSenha() {
  const senha = prompt("Digite a senha de admin:");
  if (senha === ADMIN_PASSWORD) {
    adminAutenticado = true;
    adminView.style.display = 'flex';
  } else {
    alert("Senha incorreta!");
  }
}

adminBtn.onclick = () => {
  if (adminAutenticado) {
    adminView.style.display = 'flex';
  } else {
    solicitarSenha();
  }
};

closeAdmin.onclick = () => adminView.style.display = 'none';

function renderCarrinho() {
  carrinhoList.innerHTML = '';
  if (carrinho.length === 0) {
    carrinhoList.innerHTML = '<div class="small">Seu carrinho está vazio.</div>';
    return;
  }
  let total = 0;
  let mensagem = "Olá! Quero comprar:\n";
  carrinho.forEach((p, idx) => {
    total += parseFloat(p.price);
    mensagem += `• ${p.name} - R$ ${p.price}\n`;
    const item = document.createElement('div');
    item.className = 'adminItem';
    item.innerHTML = `
      <img src="${p.image}" style="width:48px;height:38px;object-fit:cover;border-radius:8px">
      <div style="flex:1">
        <strong>${p.name}</strong>
        <div class="small">R$ ${p.price}</div>
      </div>
      <button class="btn remove" style="background:transparent;color:var(--accent);border:1px solid rgba(255,255,255,0.04)">Remover</button>
    `;
    item.querySelector('.remove').onclick = () => {
      carrinho.splice(idx, 1);
      localStorage.setItem('carrinho', JSON.stringify(carrinho));
      renderCarrinho();
    };
    carrinhoList.appendChild(item);
  });
  mensagem += `Total: R$ ${total.toFixed(2)}`;

  const totalDiv = document.createElement('div');
  totalDiv.className = 'small';
  totalDiv.style = 'margin-top:18px;font-weight:bold;font-size:16px;';
  totalDiv.innerHTML = `Total: R$ ${total.toFixed(2)}`;
  carrinhoList.appendChild(totalDiv);

  // Botão WhatsApp
  const whatsappBtn = document.createElement('a');
  whatsappBtn.className = 'btn';
  whatsappBtn.style = 'margin-top:18px;display:block;text-align:center;';
  const msgEncoded = encodeURIComponent(mensagem);
  whatsappBtn.href = `https://wa.me/5561998247363?text=${msgEncoded}`;
  whatsappBtn.target = '_blank';
  whatsappBtn.innerText = 'Finalizar compra pelo WhatsApp';
  carrinhoList.appendChild(whatsappBtn);
}

carrinhoBtn.onclick = () => {
  renderCarrinho();
  carrinhoView.style.display = 'block';
};

fecharCarrinho.onclick = () => carrinhoView.style.display = 'none';

// Inicializa
renderCatalog();
renderAdminList();