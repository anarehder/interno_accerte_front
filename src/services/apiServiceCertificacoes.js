import axios from "axios";
import { msalInstance } from "./authConfig";
import { getIdToken } from "./graph";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

async function getAuthHeaders() {
    const idToken = await getIdToken(msalInstance, msalInstance.getAllAccounts());
    return { headers: { Authorization: `Bearer ${idToken}` } };
}

async function criarEmissor(body){
    return axios.post(`${BASE_URL}/certificados/criar/emissor`, body, await getAuthHeaders())
}

async function buscarEmissor(body){
    return axios.post(`${BASE_URL}/certificados/buscar/emissor`, body, await getAuthHeaders())
}

async function criarNivel(body){
    return axios.post(`${BASE_URL}/certificados/criar/niveis`, body, await getAuthHeaders())
}

async function buscarNivel(body){
    return axios.post(`${BASE_URL}/certificados/buscar/niveis`, body, await getAuthHeaders())
}

async function criarCertificacao(body){
    return axios.post(`${BASE_URL}/certificados/criar/certificacao`, body, await getAuthHeaders())
}

async function buscarCertificacao(body){
    return axios.post(`${BASE_URL}/certificados/buscar/certificacao`, body, await getAuthHeaders())
}

async function buscarCertificacaoPorEmissor(emissorId, body){
    return axios.post(`${BASE_URL}/certificados/buscar/certificacao/${emissorId}`, body, await getAuthHeaders())
}

async function criarCertFunc(body){
    return axios.post(`${BASE_URL}/certificados/criar/funcionariocert`, body, await getAuthHeaders())
}

async function buscarListaCertsNiveis(body){
    return axios.post(`${BASE_URL}/certificados/lista/niveis`, body, await getAuthHeaders())
}

async function buscarListaCertsNiveisEmissor(body, emissorId){
    return axios.post(`${BASE_URL}/certificados/lista/niveis/emissor/${emissorId}`, body, await getAuthHeaders())
}

async function buscarTop3Geral(body){
    return axios.post(`${BASE_URL}/certificados/top3/all`, body, await getAuthHeaders())
}

async function buscarListaFuncCerts(body){
    return axios.post(`${BASE_URL}/certificados/lista/funcionarios`, body, await getAuthHeaders())
}

async function editarStatus(body){
    return axios.post(`${BASE_URL}/certificados/editar/certificacao/status`, body, await getAuthHeaders())
}

async function buscarListaValores(body){
    return axios.post(`${BASE_URL}/certificados/lista/agrupada`, body, await getAuthHeaders())
}

async function editarCertificacao(body, id){
    return axios.post(`${BASE_URL}/certificados/editar/certificacao/id/${id}`, body, await getAuthHeaders())
}

async function buscarCertificacaoPorId(id){
    return axios.get(`${BASE_URL}/certificados/buscar/certificacao/id/${id}`, await getAuthHeaders())
}

async function editarCertificacaoFuncionario(body, id){
    return axios.post(`${BASE_URL}/certificados/editar/funcionariocert/id/${id}`, body, await getAuthHeaders())
}

async function buscarCertificacaoFuncionarioPorId(id){
    return axios.get(`${BASE_URL}/certificados/buscar/funcionariocert/id/${id}`, await getAuthHeaders())
}

async function deletarCertificacao(body, id){
    const authHeaders = await getAuthHeaders();
    return axios.delete(`${BASE_URL}/certificados/deletar/certificacao/${id}`, {
        ...authHeaders,
        data: body
    })
}

async function deletarCertificacaoFuncionario(body, id){
    const authHeaders = await getAuthHeaders();
    return axios.delete(`${BASE_URL}/certificados/deletar/funcionariocert/${id}`, {
        ...authHeaders,
        data: body
    })
}

const apiServiceCertificacoes = { criarEmissor, buscarEmissor, criarNivel, buscarNivel, criarCertificacao, buscarCertificacao, buscarCertificacaoPorEmissor, criarCertFunc, buscarListaCertsNiveis, buscarListaCertsNiveisEmissor, buscarTop3Geral, buscarListaFuncCerts, editarStatus, buscarListaValores, editarCertificacao, editarCertificacaoFuncionario, buscarCertificacaoPorId, buscarCertificacaoFuncionarioPorId, deletarCertificacao, deletarCertificacaoFuncionario }

export default apiServiceCertificacoes;
