

// Adicionando algumas tarefas

function adicionarTarefa(tarefa,lista_tarefas) {
    lista_tarefas.push(tarefa);
    console.log(`Tarefa adicionada: ${tarefa}`);
    return
}



// Listando tarefas


function listarTarefas(lista_tarefas) {
    console.log("Lista de Tarefas:");
    for (let i = 0; i < lista_tarefas.length; i++) {
        console.log(`${i + 1}° Tarefa: ${lista_tarefas[i]}`);
    }
    return
}

// Removendo uma tarefa
function removerTarefa(indice,lista_tarefas) {
    if (indice > 0 && indice <=lista_tarefas.length) {
        const tarefaRemovida = lista_tarefas.splice(indice - 1, 1);
        console.log(`Tarefa removida: ${tarefaRemovida}`);
    } else {
        console.log("´Indice inv´alido.");
    }
    return
}


let tarefas = [];

// Adicionando tarefas
adicionarTarefa("Estudar JavaScript",tarefas);
adicionarTarefa("Fazer exercícios",tarefas);
adicionarTarefa("Ler um livro",tarefas);

// Listando tarefas novamente
listarTarefas(tarefas);

// Removendo a segunda tarefa
removerTarefa(2,tarefas);
// Listando tarefas novamente
listarTarefas(tarefas);