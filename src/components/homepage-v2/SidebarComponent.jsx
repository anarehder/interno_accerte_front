import styled from "styled-components";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    FiHome,
    FiInfo,
    FiUser,
    FiBriefcase,
    FiVolume2,
    FiBookmark,
    FiCpu,
    FiTrendingUp,
    FiFileText,
    FiHeadphones,
    FiArrowRight,
    FiChevronLeft,
} from "react-icons/fi";
import Logo from "../../assets/basic/logo-completa-branca.png";
import LogoIcon from "../../assets/basic/favicon-accerte.svg";
import { colors } from "./ui/colors";

const MENU_ITEMS = [
    { label: "Início", icon: FiHome, to: "/homepagev2" },
    { label: "Sobre nós", icon: FiInfo, to: "/sobre" },
    { label: "Para o colaborador", icon: FiUser, to: "/beneficios" },
    { label: "Para o trabalho", icon: FiBriefcase, to: "/links" },
    { label: "Fique por dentro", icon: FiVolume2, to: "/fiquepordentro" },
    { label: "Nossa marca", icon: FiBookmark, to: "/politicas" },
    { label: "Gestão de ti", icon: FiCpu, to: "/equipamentos" },
    { label: "Gestão à vista", icon: FiTrendingUp, to: "/painelgestores" },
    { label: "Solicitações", icon: FiFileText, to: "/ferias" },
];

function SidebarComponent() {
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <SidebarWrapper $collapsed={collapsed}>
            <TopRow $collapsed={collapsed}>
                <LogoWrapper>
                    <img src={collapsed ? LogoIcon : Logo} alt="Accerte" />
                </LogoWrapper>
                <ToggleButton
                    onClick={() => setCollapsed((prev) => !prev)}
                    $collapsed={collapsed}
                    title={collapsed ? "Expandir menu" : "Recolher menu"}
                >
                    <FiChevronLeft size={16} />
                </ToggleButton>
            </TopRow>

            <Nav>
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.to;
                    return (
                        <NavItem
                            key={item.label}
                            to={item.to}
                            $active={active}
                            $collapsed={collapsed}
                            title={collapsed ? item.label : undefined}
                        >
                            <Icon size={20} />
                            {!collapsed && <span>{item.label}</span>}
                        </NavItem>
                    );
                })}
            </Nav>

            <SupportCard $collapsed={collapsed}>
                <SupportIcon title={collapsed ? "Fale com a gente" : undefined}>
                    <FiHeadphones size={20} />
                </SupportIcon>
                {!collapsed && (
                    <>
                        <SupportText>
                            <h4>Fale com a gente</h4>
                            <p>Dúvidas, sugestões ou necessita de suporte?</p>
                        </SupportText>
                        <SupportButton>
                            Abrir chamado <FiArrowRight size={16} />
                        </SupportButton>
                    </>
                )}
            </SupportCard>
        </SidebarWrapper>
    );
}

export default SidebarComponent;

const SidebarWrapper = styled.aside`
    display: flex;
    width: ${(props) => (props.$collapsed ? "88px" : "260px")};
    min-width: ${(props) => (props.$collapsed ? "88px" : "260px")};
    height: 100vh;
    position: sticky;
    top: 0;
    flex-direction: column;
    background: linear-gradient(180deg, ${colors.navy} 0%, ${colors.navyDark} 100%);
    padding: 28px ${(props) => (props.$collapsed ? "16px" : "20px")};
    gap: 28px;
    transition: width 0.2s ease, padding 0.2s ease;
`;

const TopRow = styled.div`
    flex-direction: ${(props) => (props.$collapsed ? "column" : "row")};
    align-items: center;
    justify-content: ${(props) => (props.$collapsed ? "center" : "space-between")};
    gap: 14px;
`;

const LogoWrapper = styled.div`
    padding: 0 4px;
    width: fit-content;

    img {
        height: 32px;
        width: auto;
        object-fit: contain;
    }
`;

const ToggleButton = styled.button`
    width: 30px;
    height: 30px;
    min-width: 30px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    align-items: center;
    justify-content: center;
    padding: 0;

    svg {
        transition: transform 0.2s ease;
        transform: rotate(${(props) => (props.$collapsed ? "180deg" : "0deg")});
    }

    &:hover {
        background-color: rgba(255, 255, 255, 0.18);
    }
`;

const Nav = styled.nav`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const NavItem = styled(Link)`
    display: flex;
    align-items: center;
    justify-content: ${(props) => (props.$collapsed ? "center" : "flex-start")};
    gap: 14px;
    padding: ${(props) => (props.$collapsed ? "12px" : "12px 14px")};
    border-radius: 10px;
    color: ${(props) => (props.$active ? "white" : "#AFC0E0")};
    background-color: ${(props) => (props.$active ? "rgba(255, 255, 255, 0.12)" : "transparent")};
    font-weight: ${(props) => (props.$active ? 600 : 500)};
    font-size: 14.5px;

    svg {
        min-width: 20px;
    }

    &:hover {
        background-color: rgba(255, 255, 255, 0.08);
        color: white;
    }
`;

const SupportCard = styled.div`
    margin-top: auto;
    flex-direction: column;
    align-items: ${(props) => (props.$collapsed ? "center" : "stretch")};
    gap: 10px;
    background-color: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    padding: ${(props) => (props.$collapsed ? "12px" : "18px")};
`;

const SupportIcon = styled.div`
    width: 38px;
    height: 38px;
    min-width: 38px;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.12);
    align-items: center;
    justify-content: center;
    color: white;
`;

const SupportText = styled.div`
    flex-direction: column;
    gap: 4px;

    h4 {
        color: white;
        font-size: 14px;
        font-weight: 700;
    }

    p {
        color: #AFC0E0;
        font-size: 12.5px;
        text-align: left;
        line-height: 17px;
    }
`;

const SupportButton = styled.button`
    align-items: center;
    justify-content: center;
    gap: 8px;
    background-color: ${colors.blue};
    color: white;
    border: none;
    border-radius: 10px;
    padding: 11px 14px;
    font-size: 13.5px;
    font-weight: 600;

    &:hover {
        background-color: ${colors.blueLight};
    }
`;
