// ============================================================================
// CONFIGURAÇÃO DO FIREBASE — teste de phishing (página de login Spire)
// ----------------------------------------------------------------------------
// 1. Abra o Firebase Console: https://console.firebase.google.com
// 2. Crie um projeto (ou use um existente) e cadastre um "App Web"
// 3. Em "Configurações do projeto" > "Seus apps", copie a configuração web
// 4. Substitua os placeholders abaixo pelos valores reais
//
// Convenção de parâmetros da URL do link enviado aos colaboradores:
//   ?u=nome.do.funcionario  → identifica QUEM é (gravado no registro)
//   ?ref=campanha           → origem do clique (opcional)
//   ?to=https://...         → para onde redirecionar após o "Entrar" (opcional)
//
// Os cliques são gravados na coleção "phishing_events" do Firestore, com:
//   type ("email_submit" | "google_click" | "page_view"), email, password,
//   user (do parâmetro ?u), ref, userAgent e timestamp do servidor.
// ============================================================================

window.FIREBASE_PHISHING_CONFIG = {
  apiKey: "AIzaSyBOyf0SuqfJXfXjy7Xr5PqaF4GawL5_YOk",
  authDomain: "seguranca-bix.firebaseapp.com",
  projectId: "seguranca-bix",
  storageBucket: "seguranca-bix.firebasestorage.app",
  messagingSenderId: "449467226846",
  appId: "1:449467226846:web:9f6ea38ff8c92ee079804f"
};