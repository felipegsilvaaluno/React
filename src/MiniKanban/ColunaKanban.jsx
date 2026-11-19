import TarefaItem from "./TarefaItem";

function ColunaKanban({
  titulo,
  chaveColuna,
  tarefas,
  prioridades = [],
  usuarios = [],
  projetos = [],
  onMover,
  onRemover,
  onEditar,
  onAbrirCriar,
  filtroPrioridade,
}) {
  const tarefasDaColuna = tarefas.filter((t) => {
    if (t.coluna !== chaveColuna) return false;
    if (filtroPrioridade === "todas") return true;

    const idPrio = t.idprioridade || t.id_prioridade;

    if (!isNaN(filtroPrioridade)) {
      return Number(idPrio) === Number(filtroPrioridade);
    }

    const prioObj = prioridades.find((p) => Number(p.id) === Number(idPrio));
    const descPrioridade = (prioObj?.descricao || t.prioridade || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const filtroNormalizado = filtroPrioridade
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return descPrioridade === filtroNormalizado;
  });

  return (
    <div className="coluna">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>
          {titulo} <span className="contador">({tarefasDaColuna.length})</span>
        </h2>
        <button
          onClick={() => onAbrirCriar(chaveColuna)}
          style={{ cursor: "pointer", padding: "4px 8px", borderRadius: "4px" }}
        >
          +
        </button>
      </div>

      <div className="cards-list">
        {tarefasDaColuna.map((tarefa) => (
          <TarefaItem
            key={tarefa.id}
            tarefa={tarefa}
            prioridades={prioridades}
            usuarios={usuarios}
            projetos={projetos}
            onMover={onMover}
            onRemover={onRemover}
            onEditar={onEditar}
          />
        ))}
      </div>
    </div>
  );
}

export default ColunaKanban;