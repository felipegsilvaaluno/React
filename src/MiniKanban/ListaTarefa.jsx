import TarefaItem from "./TarefaItem";

function ListaTarefa({
    tarefas = [],
    prioridades = [],
    usuarios = [],
    projetos = [],
    onMover,
    onRemover,
    onDeletar,
    onEditar,
}) {
    if (tarefas.length === 0) {
        return <p>Nenhuma tarefa aqui ainda.</p>;
    }

    return (
        <ul className="cards-list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {tarefas.map((tarefa) => (
                <li key={tarefa.id}>
                    <TarefaItem
                        tarefa={tarefa}
                        prioridades={prioridades}
                        usuarios={usuarios}
                        projetos={projetos}
                        onMover={onMover}
                        onRemover={onRemover || onDeletar}
                        onEditar={onEditar}
                    />
                </li>
            ))}
        </ul>
    );
}

export default ListaTarefa;