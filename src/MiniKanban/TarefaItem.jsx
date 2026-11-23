import CardTarefa from "./CardTarefa";

const CLASSE_PRIORIDADE = { 3: "baixa", 5: "media", 6: "alta" };

function TarefaItem({
    tarefa = {},
    texto,
    coluna,
    rotuloPrioridade,
    prioridades = [],
    usuarios = [],
    projetos = [],
    onMover,
    onRemover,
    onEditar,
}) {
    const idPrio = tarefa?.idprioridade || tarefa?.id_prioridade;
    const prioridadeObj = prioridades.find(
        (p) => Number(p.id) === Number(idPrio)
    );

    const idUser = tarefa?.usuario_id || tarefa?.usuarioId;
    const usuarioObj = usuarios.find((u) => Number(u.id) === Number(idUser));

    const idProj = tarefa?.projeto_id || tarefa?.projetoId;
    const projetoObj = projetos.find((p) => Number(p.id) === Number(idProj));

    const tarefaFinal = {
        ...tarefa,
        texto: texto || tarefa?.texto || "",
        coluna: coluna || tarefa?.coluna,
    };
    function handleMover(id, novaColuna) {
        if (!onMover) return;

        if (id !== undefined) {
            onMover(id, novaColuna);
        } else {
            onMover(novaColuna);
        }
    }

    return (
        <CardTarefa
            tarefa={tarefaFinal}
            prioridade={CLASSE_PRIORIDADE[idPrio] || "media"}
            rotuloPrioridade={rotuloPrioridade || prioridadeObj?.descricao || "Média"}
            responsavel={tarefa?.usuario || usuarioObj?.nome || "Sem responsável"}
            projeto={projetoObj?.nome || "Sem projeto"}
            onMover={handleMover}
            onRemover={onRemover}
            onEditar={onEditar}
        />
    );
}

export default TarefaItem;