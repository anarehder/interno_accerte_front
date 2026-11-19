import { useAuth } from '../../contexts/AuthContext';
import { useFuncionarios } from '../../contexts/FuncionariosContext';
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import styled from 'styled-components';
import { useState, useEffect } from 'react';
import AEMLogoAzul from '../../assets/LOGO_AEM_4.png';

function MenuBarHomeComponent({searchBar, setSearchBar, setFilteredContacts}) {
    const { user } = useAuth();
    const { dados } = useFuncionarios();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth > 1700);
    const searchAlwaysExpanded = isLargeScreen;

    useEffect(() => {
        const handleResize = () => {
            const isLarge = window.innerWidth > 1700;
            setIsLargeScreen(isLarge);
            setIsSearchOpen(isLarge); // Sempre aberto em telas grandes
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Chamar uma vez no mount

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const funcionarioLogado = dados?.funcionarios?.find(
        (contato) => contato.email?.toLowerCase() === user?.mail?.toLowerCase()
    );
    const isMarketing = funcionarioLogado?.areaId === 10 || funcionarioLogado?.areaId === 12;

    const areasTPA = [
        'Admin-Intranet',
        'Banco de Dados e Cloud',
        'Infraestrutura e Monitoramento',
        'Projetos e Sustentação',
        'Segurança da Informação',
        'Tecnologia da Informação',
        'Presidência',
    ];
    const canSeeTPA = dados?.gestores?.some((item) => {
        const email = user?.mail?.toLowerCase();
        const isGestorOuSuperior =
            item.Funcionarios?.email?.toLowerCase() === email ||
            item.GestorSuperior?.email?.toLowerCase() === email;
        return isGestorOuSuperior && areasTPA.includes(item.Areas?.area);
    }) ?? false;

    function removeAcentos(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f]/g, "");
    }

    const buscarFuncionarios = (termo) => {
        if (!dados?.funcionarios) return [];
        return dados.funcionarios.filter(contato =>
            removeAcentos(`${contato.nome} ${contato.sobrenome}`.toLowerCase())
            .includes(removeAcentos(termo.toLowerCase()))
        );
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchBar(value);

        // Filtrar e exibir em tempo real
        if (value) {
            setFilteredContacts(buscarFuncionarios(value));
        } else {
            setFilteredContacts([]);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const filtered = buscarFuncionarios(searchBar);
        setFilteredContacts(filtered);
        if (filtered.length === 0){
            alert("Nenhum resultado encontrado.")
            setSearchBar("");
        }
    };

    const toggleSearch = () => {
        // Em telas grandes sem IndicAI, sempre submete a busca (barra sempre visível)
        if (searchAlwaysExpanded) {
            return; // O submit será via form
        }

        setIsSearchOpen(!isSearchOpen);
        if (isSearchOpen) {
            setSearchBar("");
            setFilteredContacts([]);
        }
    };
    // console.log(isSearchOpen);
    return (
        <PageContainer>
            <MenuContainer>
                <ItemsBar>
                <MenuItem>
                {/* <Link to={"/sobre"}> <h1>SOBRE <span> NÓS</span></h1></Link> */}
                <h1>SOBRE <span> NÓS </span></h1>
                    <Dropdown>
                        <DropdownItem><Link to={"/sobre"}>Sobre a Accerte</Link></DropdownItem>
                        <DropdownItem><a href={'https://accerte.sharepoint.com/:b:/s/Accerte-Geral/IQDdfZP_gEekTo8FfzHefuNSAas6NnvE3UPrqp94CgY9Lbk?e=uSZSon'} target="_blank">Portfólio</a></DropdownItem>
                    </Dropdown>
                </MenuItem>
                <MenuItem>
                    <h1>GENTE <span> E GESTÃO </span></h1>
                    <Dropdown>
                        <DropdownItem><Link to={"/aniversarios"}>Aniversários</Link></DropdownItem>
                        <DropdownItem><Link to={"/beneficios"}>Benefícios</Link></DropdownItem>
                        <DropdownItem><Link to={"/calendario"}>Calendário</Link></DropdownItem>
                        <DropdownItem><Link to={"/escala"}>Escala Semanal</Link></DropdownItem>
                        <DropdownItem><Link to={"/faqs"}>FAQs</Link></DropdownItem>
                        <DropdownItem><Link to={"/ferias"}>Férias | Pausas</Link></DropdownItem>
                        {/* <DropdownItem><Link to={"/parceriaeducacional"}>IPOG</Link></DropdownItem> */}
                        <DropdownItem><Link to={"/organograma"}>Organograma</Link></DropdownItem>
                        {/* <DropdownItem><Link to={"/vagasemaberto"}>Vagas Abertas</Link></DropdownItem> */}
                    </Dropdown>
                </MenuItem>
                <MenuItem> <Link to="/contatos"><h1>NOSSA<span> AGENDA </span></h1></Link></MenuItem>
                <MenuItem> <Link to="/links"><h1>LINKS <span> RÁPIDOS</span></h1></Link></MenuItem>
                <MenuItem>
                    <h1>FIQUE  <span> POR DENTRO </span></h1>
                    <Dropdown>
                        <DropdownItem><Link to={"/comunicados"}>Comunicados</Link></DropdownItem>
                        <DropdownItem><Link to={"/noticias"}>Notícias</Link></DropdownItem>
                        <DropdownItem><Link to={"/fiquepordentro"}>Vídeos</Link></DropdownItem>
                    </Dropdown>
                </MenuItem>
                <MenuItem>
                    <h1>GESTÃO <span> DE TI </span></h1>
                    <Dropdown>
                        {/* <DropdownItem><a href="mailto:atendimento@accerte.com.br?subject=Chamado%20Interno&body=Gostaria%20de%20solicitar%20..." target="blank">JIRA E-mail</a></DropdownItem> */}
                        <DropdownItem><a href="https://accertetecnologia.atlassian.net/servicedesk/customer/portal/71" target="blank">JIRA Portal</a></DropdownItem>
                        <DropdownItem><Link to={"/dashprojetos "}>Painel de Projetos</Link></DropdownItem>
                        <DropdownItem><Link to={"/plantoes "}>Plantões</Link></DropdownItem>
                        {
                            (user?.mail === 'ana.rehder@accerte.com.br' || user?.mail === 'daniel.garcia@accerte.com.br') &&
                            <DropdownItem><Link to={"/plantoes-jira "}>Plantões (Jira)</Link></DropdownItem>
                        }
                        {
                            canSeeTPA &&
                            <DropdownItem><Link to={"/tpa "}>TPA</Link></DropdownItem>
                        }
                    </Dropdown>
                </MenuItem>
                <MenuItem>
                    <h1>GESTÃO <span>À VISTA</span></h1>
                    <Dropdown>
                        {
                            (user?.mail === 'maria.silva@accerte.com.br' || user?.mail === 'ana.rehder@accerte.com.br') &&
                            <DropdownItem> <Link to="/admin">Painel RH</Link></DropdownItem>
                        }
                        <DropdownItem> <Link to="/painelgestores">Painel Gestores</Link></DropdownItem>
                        {
                            (isMarketing || user?.mail === 'ana.rehder@accerte.com.br') &&
                            <DropdownItem> <Link to="/painelmarketing">Painel Marketing</Link></DropdownItem>
                        }
                        
                    </Dropdown>
                </MenuItem>
                <MenuItem>
                    <LogoImg src={AEMLogoAzul} alt="Accerte em Movimento" />
                    <Dropdown>
                            <DropdownItem> <Link to="/aem2">2ª Edição</Link></DropdownItem>
                            <DropdownItem> <Link to="/aem3">3ª Edição</Link></DropdownItem>
                            <DropdownItem> <Link to="/aem4">4ª Edição</Link></DropdownItem>
                    </Dropdown>
                </MenuItem>
                </ItemsBar>
                <ActionsBar>
                        <IndicAIButton href="https://accerte.com.br/indicai-interno/" target="_blank" rel="noopener noreferrer">
                            IndicAI
                        </IndicAIButton>
                    <SearchItem $isOpen={isSearchOpen || searchAlwaysExpanded} $isLargeScreen={searchAlwaysExpanded}>
                        <form onSubmit={handleSearchSubmit}>
                        {(isSearchOpen || searchAlwaysExpanded) && (
                            <input
                                type="text"
                                placeholder=" Pesquise aqui um contato"
                                value={searchBar}
                                onChange={handleSearch}
                                autoFocus={!searchAlwaysExpanded && isSearchOpen}
                            />
                        )}
                        <button type={!searchAlwaysExpanded ? "button" : "submit"} onClick={!searchAlwaysExpanded ? toggleSearch : handleSearchSubmit}>
                            <FiSearch size={25} />
                        </button>
                        </form>
                    </SearchItem>
                </ActionsBar>
                
            </MenuContainer>
        </PageContainer>
    )
}

export default MenuBarHomeComponent;

const PageContainer = styled.div`
    width: 100%;
    position: relative;
    justify-content: center;
    margin-bottom: 10px;
    z-index: 1;
`

const MenuContainer = styled.div`
    background-color: #e7e7e7; 
    display: flex;
    position: relative;
    height: 60px;
    width: 94%;
    align-items: center;
    justify-content: space-between;
    border-radius: 8px;
    box-shadow: 4px 4px 8px 4px rgba(0, 0, 0, 0.4);
`

const ItemsBar = styled.div`
    width: 83%;
    min-width: 1100px;
    // background-color: red;
}`

const ActionsBar = styled.div`
    display: flex;
    // background-color: red;
    align-items: center;
    width: 15%;
    min-width: 200px;
    margin-right: 10px;
    gap: 15px;
    justify-content: flex-end;
    
    @media (min-width: 1700px) {
        width: 460px;
        
    }
`

const IndicAIButton = styled.a`
    height: 45px;
    padding: 0 20px;
    border-radius: 10px;
    background: linear-gradient(to right, #fd644f, #f28e27);
    color: white;
    font-weight: bold;
    font-size: 17px;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 3px 3px 6px rgba(0, 0, 0, 0.3);
    }
`

const MenuItem = styled.div`
    max-width: 150px;
    height: 50px;
    color: #082764;
    border-right: 1px solid #082764;
    flex-wrap: wrap;
    position: relative;
    cursor: pointer;
    justify-content: center;
    align-items: center;
    &:hover div {
        display: block;
        justify-content: center;
        padding-top: 5px;

    }
    &:hover {
        background-color: #00348E;
        color: white;
    }
    &:hover img {
        filter: brightness(0) invert(1);
    }
    h1{
        font-size: 14px !important;
        font-weight: 400;
    }
    span {
        font-weight: 600;
    }
`;

const LogoImg = styled.img`
    width: 80%;
    object-fit: contain;
    transition: filter 0.2s ease;
`;

const SearchItem = styled.div`
    width: ${props => {
        if (props.$isLargeScreen) return 'fit-content'; // Tela grande: ajusta ao conteúdo
        return props.$isOpen ? 'fit-content' : '65px'; // Tela pequena: expansível
    }};
    position: ${props => props.$isOpen && !props.$isLargeScreen ? 'absolute' : 'relative'};
    right: ${props => props.$isOpen && !props.$isLargeScreen ? '10px' : 'auto'};
    top: ${props => props.$isOpen && !props.$isLargeScreen ? '50%' : 'auto'};
    transform: ${props => props.$isOpen && !props.$isLargeScreen ? 'translateY(-50%)' : 'none'};
    z-index: ${props => props.$isOpen && !props.$isLargeScreen ? '10' : '1'};
    border-radius: 10px;
    background-color:  #E7E7E7;
    transition: width 0.3s ease, left 0.3s ease;
    padding: 2px;

    form {
        width: ${props => {
            if (props.$isLargeScreen) return 'auto';
            return props.$isOpen ? 'auto' : '55px';
        }};
        margin-left: ${props => {
            if (props.$isLargeScreen) return '0';
            return props.$isOpen ? '0' : '0';
        }};
        height: 45px;
        display: flex;
        justify-content: ${props => {
            if (props.$isLargeScreen) return 'space-between';
            return props.$isOpen ? 'space-between' : 'center';
        }};
        background: linear-gradient(to right,#205fdd, #001143);
        border-radius: 10px;
        transition: all 0.3s ease;
        padding: 0 5px;
        input {
            width: 250px;
            color: white;
            font-size: 15px;
            font-weight: 600;
            border-right: 1px solid white;
            text-indent: 5px;   
            &::placeholder {
                color: white;
                padding-left: 5px;
                text-indent: 5px;           
            }
        }
        button {
            width: 55px;
            background-color: transparent;
            justify-content: center;
            color: white;
            padding: 0;
            border: none;
            cursor: pointer;
        }
    }
`

const Dropdown = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    max-width: 101%;
    font-size: 14px !important;
    color: white;
    text-indent: 10px;
    line-height: 32px;
    background: linear-gradient(to bottom,#00348E, #001143);
    box-shadow: 2px 4px 3px 5px rgba(0, 0, 0, 0.2);
    display: none;
    z-index: 2;
    padding-bottom: 10px;
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    h1{
        line-height: 35px;
        color: white;
        text-indent: 0px;
    }
`;

const DropdownLogo = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    margin-top: 5px;
    padding: 3px 0;
`;

const DropdownItem = styled.div`
    cursor: pointer;
    &:hover {
        color: #bfb5b5;
    }
`;