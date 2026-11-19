import axios from "axios";
import { msalInstance } from "./authConfig";
import { getIdToken } from "./graph";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;
// console.log(BASE_URL);

// em chamadas do axios que precisem estar autenticadas como ultimo argumento.
async function getAuthHeaders() {
    const idToken = await getIdToken(msalInstance, msalInstance.getAllAccounts());
    // console.log(`Bearer ${idToken}`);
    return { headers: { Authorization: `Bearer ${idToken}` } };
}

async function getPosts() {
    return axios.get(`${BASE_URL}/linkedin/posts`, await getAuthHeaders());
}

async function createUser(body) {
    return axios.post(`${BASE_URL}/funcionarios/criar`, body, await getAuthHeaders());
}

async function editUser(body) {
    return axios.post(`${BASE_URL}/funcionarios/editar`, body, await getAuthHeaders());
}

async function getVacation(email) {
    return axios.get(`${BASE_URL}/ferias/filtros/email?email=${email}`, await getAuthHeaders());
}

async function getEscala(){
    return axios.get(`${BASE_URL}/escala`, await getAuthHeaders())
}

async function createEscala(body){
    return axios.post(`${BASE_URL}/escala/criar`, body, await getAuthHeaders())
}

async function editScale(body){
    return axios.post(`${BASE_URL}/escala/editar`, body, await getAuthHeaders())
}

async function getEscalaPadrao(){
    return axios.get(`${BASE_URL}/escala-padrao`, await getAuthHeaders())
}

async function salvarEscalaPadrao(body){
    return axios.post(`${BASE_URL}/escala-padrao/salvar`, body, await getAuthHeaders())
}

async function createVacation(body){
    return axios.post(`${BASE_URL}/ferias/criar`, body, await getAuthHeaders())
}

async function createLicense(body){
    return axios.post(`${BASE_URL}/escala/licencas`, body, await getAuthHeaders())
}

async function getVacationByPeriod(inicio, fim){
    return axios.get(`${BASE_URL}/ferias/filtros/periodo?inicio=${inicio}&fim=${fim}`, await getAuthHeaders())
}

async function getVacationByEmail(email){
    return axios.get(`${BASE_URL}/ferias/filtros/email?email=${email}`, await getAuthHeaders())
}

async function getVacationAreaByPeriod(inicio, fim, body){
    return axios.post(`${BASE_URL}/ferias/filtros/periodo?inicio=${inicio}&fim=${fim}`, body, await getAuthHeaders())
}

async function getVacationAreaByEmail(email, body){
    return axios.post(`${BASE_URL}/ferias/filtros/email?email=${email}`, body, await getAuthHeaders())
}

async function getVacationByContract(tipoContrato){
    return axios.get(`${BASE_URL}/ferias/filtros/contrato?contrato=${tipoContrato}`, await getAuthHeaders())
}

async function getVagasInfo(){
    return axios.get(`${BASE_URL}/vagas`, await getAuthHeaders())
}

async function createVagas(body){
    return axios.post(`${BASE_URL}/vagas/criar`, body, await getAuthHeaders())
}

async function deleteVagas(body){
    return axios.post(`${BASE_URL}/vagas/delete`, body, await getAuthHeaders())
}


async function getVagas(body){
    return axios.post(`${BASE_URL}/vagas/buscar`, body, await getAuthHeaders())
}

async function getFullVagas(body){
    return axios.post(`${BASE_URL}/vagas/buscar/completo`, body, await getAuthHeaders())
}

async function editarVagaStatus(body){
    return axios.post(`${BASE_URL}/vagas/editar/status`, body, await getAuthHeaders())
}

async function liberarEdicaoVaga(id, edicaoLiberada){
    return axios.post(`${BASE_URL}/vagas/liberar-edicao/${id}`, { edicaoLiberada }, await getAuthHeaders())
}

async function editarVaga(id, body){
    return axios.post(`${BASE_URL}/vagas/editar/${id}`, body, await getAuthHeaders())
}

async function getSugestoes(){
    return axios.get(`${BASE_URL}/sugestoes`, await getAuthHeaders())
}

async function criarSugestoes(body){
    return axios.post(`${BASE_URL}/sugestoes/criar`, body, await getAuthHeaders())
}

async function getOnCallsPagerDuty(){
    return axios.get(`${BASE_URL}/pagerduty/oncalls`, await getAuthHeaders())
}

async function getEscalaPagerDuty(params){
    return axios.get(`${BASE_URL}/pagerduty/escala?${params}`, await getAuthHeaders())
}

async function getUsersPagerDuty(){
    return axios.get(`${BASE_URL}/pagerduty/users`, await getAuthHeaders())
}

async function getEscalaJira(params){
    return axios.get(`${BASE_URL}/jira/escala?${params}`, await getAuthHeaders())
}

async function getUsersJira(){
    return axios.get(`${BASE_URL}/jira/users`, await getAuthHeaders())
}

async function getAniversariosDia(){
    return axios.get(`${BASE_URL}/funcionarios/aniversarios`, await getAuthHeaders());
}

async function criarHumor(body){
    return axios.post(`${BASE_URL}/humor/`, body, await getAuthHeaders())
}

async function buscarHumorArea(body){
    return axios.post(`${BASE_URL}/humor/area`, body, await getAuthHeaders())
}

async function buscarHumorFuncionario(body){
    return axios.post(`${BASE_URL}/humor/funcionario`, body, await getAuthHeaders())
}

async function buscarGestoresInfo(){
    return axios.get(`${BASE_URL}/gestores`, await getAuthHeaders())
}

async function criarGestor(body){
    return axios.post(`${BASE_URL}/gestores/criar`, body, await getAuthHeaders())
}

async function editarGestor(id, body){
    return axios.post(`${BASE_URL}/gestores/editar/${id}`, body, await getAuthHeaders())
}

async function deletarGestor(id){
    return axios.post(`${BASE_URL}/gestores/delete/${id}`, null, await getAuthHeaders())
}

async function buscarInfoCriarFunc(){
    return axios.get(`${BASE_URL}/funcionarios/criarinfo`, await getAuthHeaders())
}

async function editarVacation(body){
    return axios.post(`${BASE_URL}/ferias/editar`, body, await getAuthHeaders())
}

async function approveVacation(body){
    return axios.post(`${BASE_URL}/ferias/aprovar`, body, await getAuthHeaders())
}

async function deleteVacation(body){
    return axios.post(`${BASE_URL}/ferias/delete`, body, await getAuthHeaders())
}

async function buscarFeriasGestor(body){
    return axios.post(`${BASE_URL}/ferias/analise/gestor`, body, await getAuthHeaders())
}

async function buscarFeriasRH(body){
    return axios.post(`${BASE_URL}/ferias/analise/rh`, body, await getAuthHeaders())
}

async function concluirFerias(id){
    return axios.get(`${BASE_URL}/ferias/concluir/${id}`, await getAuthHeaders())
}

async function buscarNotificacoes(body){
    return axios.post(`${BASE_URL}/notificacoes`, body, await getAuthHeaders())
}

async function buscarComunicadosHoje(body){
    return axios.post(`${BASE_URL}/comunicados/hoje`, body, await getAuthHeaders())
}

async function buscarComunicadosEmail(body){
    return axios.post(`${BASE_URL}/comunicados`, body, await getAuthHeaders())
}

async function criarComunicados(body){
    return axios.post(`${BASE_URL}/comunicados/criar`, body, await getAuthHeaders())
}

async function confirmarLeituraComunicado(body){
    return axios.post(`${BASE_URL}/comunicados/confirmar/`, body, await getAuthHeaders())
}

async function buscarFuncionarioPorArea(body){
    return axios.post(`${BASE_URL}/funcionarios/atuais/area`, body, await getAuthHeaders())
}

async function buscarFuncionarioAtivo(){
    return axios.get(`${BASE_URL}/funcionarios/atuais`, await getAuthHeaders())
}

async function criarFeedbackOnboarding(body){
    return axios.post(`${BASE_URL}/feedback/criar/onboarding`, body, await getAuthHeaders())
}

async function buscarFeedbackOnboarding(){
    return axios.get(`${BASE_URL}/feedback/buscar/onboarding`, await getAuthHeaders())
}

async function validarFeedbackOnboarding(id){
    return axios.get(`${BASE_URL}/feedback/validar/onboarding/${id}`, await getAuthHeaders())
}

async function buscarOrganograma(){
    return axios.get(`${BASE_URL}/denodo/organograma`, await getAuthHeaders())
}

async function buscarAreas(){
    return axios.get(`${BASE_URL}/areas`, await getAuthHeaders())
}

async function ragQuery(body){
    return axios.post(`${BASE_URL}/rag/pergunta`, body, await getAuthHeaders())
}

async function getNoticias(params){
    return axios.get(`${BASE_URL}/noticias${params ? `?${params}` : ""}`, await getAuthHeaders())
}

async function getLastNoticias(){
    return axios.get(`${BASE_URL}/noticias?pagina=1&limite=3`, await getAuthHeaders())
}

async function getNoticiaPorSlug(slug){
    return axios.get(`${BASE_URL}/noticias/${slug}`, await getAuthHeaders())
}

async function getNoticiasTags(){
    return axios.get(`${BASE_URL}/noticias/tags`, await getAuthHeaders())
}

async function getNoticiasCategorias(){
    return axios.get(`${BASE_URL}/noticias/categorias`, await getAuthHeaders())
}

async function criarCategoriaNoticia(body){
    return axios.post(`${BASE_URL}/noticias/categorias/criar`, body, await getAuthHeaders())
}

async function getNoticiasGerenciar(params){
    return axios.get(`${BASE_URL}/noticias/gerenciar${params ? `?${params}` : ""}`, await getAuthHeaders())
}

async function getNoticiaGerenciarPorId(id){
    return axios.get(`${BASE_URL}/noticias/gerenciar/${id}`, await getAuthHeaders())
}

async function criarNoticia(body){
    return axios.post(`${BASE_URL}/noticias/criar`, body, await getAuthHeaders())
}

async function editarNoticia(id, body){
    return axios.post(`${BASE_URL}/noticias/editar/${id}`, body, await getAuthHeaders())
}

async function deletarNoticia(id){
    return axios.delete(`${BASE_URL}/noticias/deletar/${id}`, await getAuthHeaders())
}


const apiService = { getPosts, createUser, editUser, getVacation, getEscala, createEscala, editScale, getEscalaPadrao, salvarEscalaPadrao, createVacation, createLicense, getVacationByPeriod, getVacationByEmail, getVacationByContract, getVagasInfo, createVagas, deleteVagas, getVagas, getFullVagas, getSugestoes, criarSugestoes, getOnCallsPagerDuty, getEscalaPagerDuty, getUsersPagerDuty, getEscalaJira, getUsersJira, editarVagaStatus, liberarEdicaoVaga, editarVaga, getAniversariosDia, criarHumor, buscarHumorArea, buscarHumorFuncionario, buscarGestoresInfo, criarGestor, editarGestor, deletarGestor, buscarInfoCriarFunc, editarVacation, approveVacation, deleteVacation, buscarFeriasGestor, buscarFeriasRH, concluirFerias, buscarNotificacoes, buscarComunicadosHoje, buscarComunicadosEmail, criarComunicados, confirmarLeituraComunicado, buscarFuncionarioPorArea, getVacationAreaByPeriod,getVacationAreaByEmail, buscarFuncionarioAtivo, criarFeedbackOnboarding, buscarFeedbackOnboarding, validarFeedbackOnboarding, buscarOrganograma, buscarAreas, ragQuery, getNoticias, getNoticiaPorSlug, getNoticiasTags, getLastNoticias, getNoticiasCategorias, criarCategoriaNoticia, getNoticiasGerenciar, getNoticiaGerenciarPorId, criarNoticia, editarNoticia, deletarNoticia }

export default apiService;
