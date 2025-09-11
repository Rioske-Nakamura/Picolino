function VerificaAno() {
  let ano = document.getElementById("ano").value;
  let anos = new Date(ano);
  let mes = anos.toLocaleDateString("pt-BR", { month: "long" });

  if (ano == "") {
    alert("Preencha o campo");
    return;
  } else if (
    (anos.getFullYear() % 4 == 0 && anos.getFullYear() % 100 != 0) ||
    anos.getFullYear() % 400 == 0
  ) {
    document.getElementById(
      "result"
    ).innerText = `${anos.getDate()} do ${mes} de ${anos.getFullYear()} É bissexto`;
  } else {
    document.getElementById(
      "result"
    ).innerText = `${anos.getDate()} do ${mes} de ${anos.getFullYear()} não É bissexto`;
  }
}


//https://github.com/Rioske-Nakamura/Picolino