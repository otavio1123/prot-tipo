document.addEventListener("DOMContentLoaded", () => {
  const nomeInput = document.getElementById("nomeUsuario");
  const fotoImg = document.getElementById("fotoUsuario");
  const inputFoto = document.getElementById("inputFoto");

  // Carregar dados salvos
  const perfil = JSON.parse(localStorage.getItem("perfilUsuario")) || {
    nome: "Usuário",
    foto: "../img/perfil.png"
  };

  nomeInput.value = perfil.nome;
  fotoImg.src = perfil.foto;

  // Alterar imagem de perfil
  inputFoto.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        fotoImg.src = reader.result;
        perfil.foto = reader.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Salvar alterações
  document.getElementById("salvarPerfil").addEventListener("click", () => {
    perfil.nome = nomeInput.value.trim() || "Usuário";
    localStorage.setItem("perfilUsuario", JSON.stringify(perfil));
    alert("Perfil atualizado com sucesso!");
  });

  // Excluir conta
  document.getElementById("excluirConta").addEventListener("click", () => {
    if (confirm("Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.")) {
      localStorage.removeItem("perfilUsuario");
      // Redirecionar para login
      window.location.href = "../login/login.html";
    }
  });
});
