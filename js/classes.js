// ── Representa um cliente da aplicação ───────

export class Cliente {
  constructor({ _id = null, nome, email }) {
    this._id   = _id;
    this.nome  = nome.trim();
    this.email = email.trim().toLowerCase();
  }

  // Retorna objeto limpo para envio à API
  toPayload() {
    return { nome: this.nome, email: this.email };
  }
}

// ── Gerencia estado local dos clientes ────────

export class ClienteStore {
  #clientes = [];

  // Substitui toda a lista
  definir(lista) {
    this.#clientes = lista.map(c => new Cliente(c));
  }

  // Adiciona um cliente ao estado local
  adicionar(cliente) {
    this.#clientes = [...this.#clientes, new Cliente(cliente)];
  }

  // Remove pelo _id
  remover(id) {
    this.#clientes = this.#clientes.filter(c => c._id !== id);
  }

  // Retorna cópia imutável da lista
  todos() {
    return [...this.#clientes];
  }

  // Busca por _id
  buscarPorId(id) {
    return this.#clientes.find(c => c._id === id) ?? null;
  }

  // Total de clientes
  get total() {
    return this.#clientes.length;
  }

  // Resumo com reduce (total de clientes e domínios únicos)
  resumo() {
    return this.#clientes.reduce((acc, c) => {
      const dominio = c.email.split('@')[1] ?? 'desconhecido';
      acc.total += 1;
      acc.dominios[dominio] = (acc.dominios[dominio] ?? 0) + 1;
      return acc;
    }, { total: 0, dominios: {} });
  }
}
