import styled from "styled-components";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import LogoWhite from "../../assets/basic/logo-completa-branca.png";
import { PrimaryButton } from "./ui/ButtonComponent";
import { colors } from "./ui/colors";

const SLIDES_COUNT = 5;

function HeroBannerComponent() {
    return (
        <BannerWrapper>
            <NavButton $side="left">
                <FiChevronLeft size={20} />
            </NavButton>

            <Content>
                <Title>
                    Tecnologia que conecta, <br />
                    soluções que <span>transformam</span>, <br />
                    pessoas que impulsionam <br />
                    o <span>futuro.</span>
                </Title>
                <PrimaryButton>Saiba mais</PrimaryButton>
            </Content>

            <LogoMark src={LogoWhite} alt="" />

            <NavButton $side="right">
                <FiChevronRight size={20} />
            </NavButton>

            <Dots>
                {Array.from({ length: SLIDES_COUNT }).map((_, index) => (
                    <Dot key={index} $active={index === 0} />
                ))}
            </Dots>
        </BannerWrapper>
    );
}

export default HeroBannerComponent;

const BannerWrapper = styled.div`
    position: relative;
    flex: 2.4;
    min-height: 260px;
    align-items: center;
    overflow: hidden;
    border-radius: 20px;
    background: linear-gradient(120deg, ${colors.navy} 0%, ${colors.navyDark} 100%);
    padding: 0 40px;
`;

const Content = styled.div`
    position: relative;
    z-index: 2;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
    max-width: 440px;
`;

const Title = styled.h2`
    text-align: left;
    color: white;
    font-size: 26px;
    font-weight: 700;
    line-height: 34px;

    span {
        color: ${colors.cyan};
    }
`;

const LogoMark = styled.img`
    position: absolute;
    right: -30px;
    top: 50%;
    transform: translateY(-50%);
    width: 420px;
    height: auto;
    opacity: 0.18;
    z-index: 1;
`;

const NavButton = styled.button`
    position: absolute;
    ${(props) => (props.$side === "left" ? "left: 16px;" : "right: 16px;")}
    top: 50%;
    transform: translateY(-50%);
    z-index: 3;
    width: 34px;
    height: 34px;
    min-width: 34px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.12);
    border: none;
    color: white;
    align-items: center;
    justify-content: center;

    &:hover {
        background-color: rgba(255, 255, 255, 0.22);
    }
`;

const Dots = styled.div`
    position: absolute;
    bottom: 18px;
    left: 0;
    right: 0;
    z-index: 2;
    width: fit-content;
    margin: 0 auto;
    gap: 8px;
`;

const Dot = styled.span`
    display: flex;
    width: ${(props) => (props.$active ? "18px" : "7px")};
    height: 7px;
    border-radius: 4px;
    background-color: ${(props) => (props.$active ? colors.cyan : "rgba(255, 255, 255, 0.35)")};
`;
