// Formatações úteis
export const formatters = {
  // Formatar data
  formatDate(date: Date | string, locale: string = "pt-BR"): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toLocaleDateString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  },

  // Formatar data e hora
  formatDateTime(date: Date | string, locale: string = "pt-BR"): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return dateObj.toLocaleString(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  },

  // Formatar moeda
  formatCurrency(
    value: number,
    currency: string = "BRL",
    locale: string = "pt-BR"
  ): string {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency,
    }).format(value);
  },

  // Formatar número
  formatNumber(value: number, locale: string = "pt-BR"): string {
    return new Intl.NumberFormat(locale).format(value);
  },

  // Formatar CPF
  formatCPF(cpf: string): string {
    const cleaned = cpf.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{3})(\d{2})$/);
    if (match) {
      return `${match[1]}.${match[2]}.${match[3]}-${match[4]}`;
    }
    return cpf;
  },

  // Formatar telefone
  formatPhone(phone: string): string {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 11) {
      const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);
      if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
      }
    } else if (cleaned.length === 10) {
      const match = cleaned.match(/^(\d{2})(\d{4})(\d{4})$/);
      if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
      }
    }
    return phone;
  },

  // Truncar texto
  truncateText(
    text: string,
    maxLength: number,
    suffix: string = "..."
  ): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + suffix;
  },

  // Capitalizar primeira letra
  capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  },

  // Capitalizar cada palavra
  titleCase(text: string): string {
    return text
      .split(" ")
      .map((word) => this.capitalize(word))
      .join(" ");
  },
};
