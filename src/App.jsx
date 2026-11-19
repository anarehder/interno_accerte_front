import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MsalProvider } from '@azure/msal-react';
import { msalInstance } from "./services/authConfig";
import { AuthProvider } from "./contexts/AuthContext";
import { FuncionariosProvider } from "./contexts/FuncionariosContext";
import styled from 'styled-components'
import BenefitsPage from "./pages/BenefitsPage";
import VacationsPage from "./pages/VacationsPage";
import EquipmentsPage from "./pages/EquipmentsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ContactsPage from "./pages/ContactsPage";
import AnniversaryPage from "./pages/AnniversaryPage";
import CalendarPage from "./pages/CalendarPage";
import PolicyPage from "./pages/PolicyPage";
import CertificationsPage from "./pages/CertificationsPage";
import CompliancePage from "./pages/CompliancePage";
import FastLinksPage from "./pages/FastLinksPage";
import ScalePage from "./pages/ScalePage";
import AboutUsPage from "./pages/AboutUsPage";
import AdminPage from "./pages/AdminPage";
import UpdatesPage from "./pages/UpdatesPage";
import PainelGestoresPage from "./pages/PainelGestoresPage";
import BeneficiosPage from "./pages/BeneficiosPage";
import FAQPage from "./pages/FAQPage";
import ParceriaEducacionalPage from "./pages/ParceriaEducacionalPage";
import VagasAbertasPage from "./pages/VagasAbertasPage";
import PlantoesTIPage from "./pages/PlantoesTIPage";
import PlantoesJiraPage from "./pages/PlantoesJiraPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import HomePagev2 from "./pages/HomePagev2";
import ComunicadosPage from "./pages/ComunicadosPage";
import NoticiaDetalhePage from "./pages/NoticiaDetalhePage";
import ListaNoticiasPage from "./pages/ListaNoticiasPage";
import CriarNoticiaPage from "./pages/painel-marketing-pages/CriarNoticiaPage";
import EditarNoticiaPage from "./pages/painel-marketing-pages/EditarNoticiaPage";
import GerenciarNoticiasPage from "./pages/painel-marketing-pages/GerenciarNoticiasPage";
import CertificationsAdminPage from "./pages/CertificationsAdminPage";
import SignatureEmail2025Page from "./pages/SignatureEmail2025Page";
import HumorGestoresPage from "./pages/painel-gestores-pages/HumorGestoresPage";
import CriarVagaPage from "./pages/painel-gestores-pages/CriarVagaPage";
import EditarVagaPage from "./pages/painel-gestores-pages/EditarVagaPage";
import ListaVagasPage from "./pages/painel-gestores-pages/ListaVagasPage";
import AprovarFeriasPage from "./pages/painel-gestores-pages/AprovarFeriasPage";
import FiltrarFeriasPage from "./pages/painel-gestores-pages/FiltrarFeriasPage";
import MeusFuncionariosPage from "./pages/painel-gestores-pages/MeusFuncionariosPage";
import UsuariosAdminPage from "./pages/painel-admin-pages/UsuariosAdminPage";
import CriarUsuarioAdminPage from "./pages/painel-admin-pages/CriarUsuarioAdminPage";
import EditarUsuarioAdminPage from "./pages/painel-admin-pages/EditarUsuarioAdminPage";
import FuncionariosAdminPage from "./pages/painel-admin-pages/FuncionariosAdminPage";
import GestoresAdminPage from "./pages/painel-admin-pages/GestoresAdminPage";
import AprovarFeriasAdminPage from "./pages/painel-admin-pages/AprovarFeriasAdminPage";
import EscalasAdminPage from "./pages/painel-admin-pages/EscalasAdminPage";
import CriarFeriasLicAdminPage from "./pages/painel-admin-pages/CriarFeriasLicAdminPage";
import FiltrarFeriasAdminPage from "./pages/painel-admin-pages/FiltrarFeriasAdminPage";
import FeriasCompletasAdminPage from "./pages/painel-admin-pages/FeriasCompletasAdminPage";
import ProtectedRoute from "./components/ProtectedRoute";
import NovoComunicadoPage from "./pages/painel-marketing-pages/NovoComunicadoPage";
import NovoArquivoBucketPage from "./pages/painel-marketing-pages/NovoArquivoBucketPage";
import ListaArquivosCloudPage from "./pages/painel-marketing-pages/ListaArquivosCloudPage";
import ListaComunicadosPage from "./pages/painel-marketing-pages/ListaComunicadosPage";
import PainelMarketingPage from "./pages/painel-marketing-pages/PainelMarketingPage";
import FeedbackGestorPage from "./pages/painel-gestores-pages/FeedbackGestorPage";
import ListaFeedbackGestorPage from "./pages/painel-gestores-pages/ListaFeedbackGestorPage";
import OrganogramaPage from "./pages/OrganogramaPage";
import PortifolioPage from "./pages/PortfolioPage";
import PortfolioPage from "./pages/PortfolioPage";
import PowerBIProjetos from "./pages/PowerBIDashs";
import AEM2Page from "./pages/AEM-pages/AEM2Page";
import AEM3Page from "./pages/AEM-pages/AEM3Page";
import AEM4Page from "./pages/AEM-pages/AEM4Page";
import TpaPage from "./pages/tpa/TpaPage";

function App() {

  return (
    <AppContainer>
      <MsalProvider instance={msalInstance}>
        <AuthProvider>
          <FuncionariosProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/homepage" element={<HomePage />} />
                  <Route path="/homepagev2" element={<HomePagev2 />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/sobre" element={<AboutUsPage />} />
                  <Route path="/beneficios" element={<BenefitsPage />} />
                  <Route path="/equipamentos" element={<EquipmentsPage />} />
                  <Route path="/assinatura" element={<SignatureEmail2025Page />} />
                  <Route path="/certificacoes" element={<CertificationsPage />} />
                  <Route path="/certificacoes/admin" element={<CertificationsAdminPage />} />
                  <Route path="/ferias" element={<VacationsPage />} />
                  <Route path="/contatos" element={<ContactsPage />} />
                  <Route path="/aniversarios" element={<AnniversaryPage />} />
                  <Route path="/calendario" element={<CalendarPage />} />
                  <Route path="/politicas" element={<PolicyPage />} />
                  <Route path="/compliance" element={<CompliancePage />} />
                  <Route path="/escala" element={<ScalePage />} />
                  <Route path="/links" element={<FastLinksPage />} />
                  <Route path="/fiquepordentro" element={<UpdatesPage />} />
                  <Route path="/dashprojetos" element={<PowerBIProjetos />} />
                  <Route path="/painelgestores" element={<PainelGestoresPage />} />
                  <Route path="/faqs" element={<FAQPage />} />
                  <Route path="/parceriaeducacional" element={<ParceriaEducacionalPage />} />
                  <Route path="/beneficios" element={<BeneficiosPage />} />
                  {/* <Route path="/vagasemaberto" element={<VagasAbertasPage />} /> */}
                  <Route path="/plantoes" element={<PlantoesTIPage />} />
                  <Route path="/plantoes-jira" element={<PlantoesJiraPage />} />
                  <Route path="/comunicados" element={<ComunicadosPage />} />
                  <Route path="/noticias" element={<ListaNoticiasPage />} />
                  <Route path="/noticias/:slug" element={<NoticiaDetalhePage />} />
                  <Route path="/feedback/onboarding" element={<FeedbackGestorPage />} />
                  <Route path="/feedback/onboarding/lista" element={<ListaFeedbackGestorPage />} />
                  <Route path="/humorequipe" element={<HumorGestoresPage />} />
                  <Route path="/criarvaga" element={<CriarVagaPage />} />
                  <Route path="/editarvaga" element={<EditarVagaPage />} />
                  <Route path="/listavagas" element={<ListaVagasPage />} />
                  <Route path="/aprovarferias" element={<AprovarFeriasPage />} />
                  <Route path="/filtrarferias" element={<FiltrarFeriasPage />} />
                  <Route path="/meusfuncionarios" element={<MeusFuncionariosPage />} />
                  <Route path="/usuariosadmin" element={<UsuariosAdminPage />} />
                  <Route path="/criarusuario/admin" element={<CriarUsuarioAdminPage />} />
                  <Route path="/editarusuario/admin" element={<EditarUsuarioAdminPage />} />
                  <Route path="/funcionarios/admin" element={<FuncionariosAdminPage />} />
                  <Route path="/gestores/admin" element={<GestoresAdminPage />} />
                  <Route path="/aprovarferias/admin" element={<AprovarFeriasAdminPage />} />
                  <Route path="/escalas/admin" element={<EscalasAdminPage />} />
                  <Route path="/criarferias/admin" element={<CriarFeriasLicAdminPage />} />
                  <Route path="/filtrarferias/admin" element={<FiltrarFeriasAdminPage />} />
                  <Route path="/ferias-completions" element={<FeriasCompletasAdminPage />} />
                  <Route path="/criarcomunicado" element={<NovoComunicadoPage />} />
                  <Route path="/criararquivocloud" element={<NovoArquivoBucketPage />} />
                  <Route path="/arquivoscloud" element={<ListaArquivosCloudPage />} />
                  <Route path="/listacomunicados" element={<ListaComunicadosPage />} />
                  <Route path="/painelmarketing" element={<PainelMarketingPage />} />
                  <Route path="/criarnoticia" element={<CriarNoticiaPage />} />
                  <Route path="/editarnoticia" element={<EditarNoticiaPage />} />
                  <Route path="/gerenciarnoticias" element={<GerenciarNoticiasPage />} />
                  <Route path="/organograma" element={<OrganogramaPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/tpa" element={<TpaPage />} />
                  <Route path="/aem2" element={<AEM2Page />} />
                  <Route path="/aem3" element={<AEM3Page />} />
                  <Route path="/aem4" element={<AEM4Page />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter >
          </FuncionariosProvider>
        </AuthProvider>
      </MsalProvider>
    </AppContainer >
  )
}

export default App

const AppContainer = styled.main`
  width: 100vw;
  overflow: hidden;
  // background-color: #F0F5F9;
  background-color: white;
  min-height: 100vh;
`