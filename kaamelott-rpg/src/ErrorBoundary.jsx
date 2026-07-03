import { Component } from "react";

// Empêche le "black screen" : si une erreur survient dans le jeu,
// on affiche un message clair au lieu d'un écran noir, et on garde l'erreur visible.
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Erreur capturée par ErrorBoundary:", error, info);
  }
  handleReset = () => {
    // Repli : on tente de recharger proprement
    this.setState({ hasError: false, error: null });
  };
  handleClearSave = () => {
    try { localStorage.removeItem("camelot_save"); } catch (e) {}
    window.location.reload();
  };
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "100vh", background: "#120d08", color: "#e0c89a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", padding: 24 }}>
          <div style={{ maxWidth: 500, textAlign: "center", background: "#1d1409", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 12, padding: 32 }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🐉</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", marginBottom: 12 }}>Un dragon a mangé le jeu</h2>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: "#cbb68f", marginBottom: 20 }}>
              Une erreur est survenue. Pas de panique, ta progression est probablement sauvegardée. Tu peux réessayer, et si ça persiste, repartir d'une sauvegarde propre.
            </p>
            <div style={{ background: "rgba(192,57,43,0.1)", border: "1px solid rgba(192,57,43,0.3)", borderRadius: 6, padding: 12, marginBottom: 20, fontSize: 11, color: "#e0a89a", fontFamily: "monospace", wordBreak: "break-word" }}>
              {this.state.error?.message || "Erreur inconnue"}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={this.handleReset} style={{ background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.4)", color: "#D4A843", padding: "10px 20px", borderRadius: 6, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>Réessayer</button>
              <button onClick={this.handleClearSave} style={{ background: "rgba(192,57,43,0.15)", border: "1px solid rgba(192,57,43,0.4)", color: "#e0a89a", padding: "10px 20px", borderRadius: 6, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>Nouvelle partie propre</button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
