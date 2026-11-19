import styled from "styled-components";
import Logo from "../../assets/basic/logo-completa-branca.png";
import { colors } from "./ui/colors";

const LINKS = ["Políticas e diretrizes", "Privacidade", "Termos de uso", "FAQ"];

function FooterComponent() {
    return (
        <FooterWrapper>
            <Brand>
                <img src={Logo} alt="Accerte" />
                <span>Intranet Accerte | {new Date().getFullYear()} © Todos os direitos reservados.</span>
            </Brand>

            <Links>
                {LINKS.map((link) => (
                    <a key={link}>{link}</a>
                ))}
            </Links>
        </FooterWrapper>
    );
}

export default FooterComponent;

const FooterWrapper = styled.footer`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 32px;
    background-color: ${colors.navy};
`;

const Brand = styled.div`
    align-items: center;
    gap: 14px;

    img {
        height: 22px;
        width: auto;
        filter: brightness(0.85);
    }

    span {
        font-size: 12.5px;
        color: #AFC0E0;
        white-space: nowrap;
    }
`;

const Links = styled.div`
    width: fit-content;
    align-items: center;
    gap: 20px;

    a {
        font-size: 12.5px;
        color: #AFC0E0;
        white-space: nowrap;

        &:hover {
            color: white;
        }
    }
`;
