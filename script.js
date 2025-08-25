 let pedidos = [
      {id: 1, nome : "teclado", quantidade : 2, valor : 8.00, status : "entregue"},
      {id: 2, nome : "mouse", quantidade : 1, valor : 5.00, status : "em transito"},
      {id: 3, nome : "monitor", quantidade : 1, valor : 300.00, status : "a caminho para entrega"},
      {id: 4, nome : "cabo hdmi", quantidade : 3, valor : 15.00, status : "cancelado"},
      {id: 5, nome : "gabinete", quantidade : 1, valor : 150.00, status : "enviado"},
      {id: 6, nome : "fonte", quantidade : 1, valor : 200.00, status : "enviado"},
    ];

    const statusOpcoes = [
      "enviado", 
      "em transito", 
      "a caminho para entrega", 
      "entregue", 
      "cancelado"
    ];

    function listarPedidos(){
      let lista = document.getElementById("lista-pedidos");
      lista.innerHTML = "";
      pedidos.forEach((pedido, index) => {
        let item = document.createElement("li");
        if (pedido.status in statusOpcoes) {
          item.textContent = `Pedido ${index + 1}: ${pedido.nome} - Quantidade: ${pedido.quantidade} - Valor: R$${pedido.valor.toFixed(2)} - Status: ${pedido.status}`;
        }
        else {
          item.textContent = `Pedido ${index + 1}: ${pedido.nome} - Quantidade: ${pedido.quantidade} - Valor: R$${pedido.valor.toFixed(2)} - Status: Desconhecido`;
        }
        lista.appendChild(item);
      });
    }

    function preencherSelect(){
      let select = document.getElementById("pedido-select");
      select.innerHTML = "";
      pedidos.forEach((pedido, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = `${pedido.nome} (Pedido ${pedido.id})`;
        select.appendChild(option);
      });

         select.addEventListener("change", () => {
        mostrarCheckboxStatus(select.value);
      });
    }

    function mostrarCheckboxStatus(index){
      let container = document.getElementById("status-options");
      container.innerHTML = "";

      statusOpcoes.forEach(status => {
        let label = document.createElement("label");
        let checkbox = document.createElement("input");
        checkbox.type = "radio";  
        checkbox.name = "status"; 
        checkbox.value = status;
        if(pedidos[index].status === status){
          checkbox.checked = true;
        }
        checkbox.addEventListener("change", () => {
          alterarStatus(index, status);
        });

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(" " + status));
        container.appendChild(label);
        container.appendChild(document.createElement("br"));
      });
    }

    function alterarStatus(index, novoStatus){

        if (pedidos[index].status === 'cancelado') {
          alert("Não é possível alterar o status de um pedido cancelado.");
          mostrarCheckboxStatus(index);
        } else if (pedidos[index].status === 'entregue' && novoStatus !== 'cancelado') {
          alert("Não é possível alterar o status de um pedido que já foi entregue, exceto para 'cancelado'.");
          mostrarCheckboxStatus(index);
        } else {
          pedidos[index].status = novoStatus;
          listarPedidos();
          
        }

    }

    function initialize(){
      listarPedidos();
      preencherSelect();
      mostrarCheckboxStatus(0); 
    }