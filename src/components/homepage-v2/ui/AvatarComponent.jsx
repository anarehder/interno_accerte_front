import styled from "styled-components";
import { colors } from "./colors";

const PALETTE = [colors.blue, colors.teal, colors.purple, colors.pink, colors.orange, colors.green];

function getColorFromName(name = "") {
    const index = name.charCodeAt(0) % PALETTE.length;
    return PALETTE[Math.max(index, 0)];
}

function getInitials(name = "") {
    const palavras = name.trim().split(/\s+/).filter(Boolean);
    if (palavras.length === 0) return "?";
    const iniciais = palavras.map((p) => p[0].toUpperCase()).join("");
    return iniciais.length > 1 ? iniciais[0] + iniciais[iniciais.length - 1] : iniciais;
}

function AvatarComponent({ name, image, size = 44, color }) {
    return (
        <AvatarWrapper $size={size} $bg={color || getColorFromName(name)}>
            {image ? <img src={image} alt={name} /> : <span>{getInitials(name)}</span>}
        </AvatarWrapper>
    );
}

export default AvatarComponent;

const AvatarWrapper = styled.div`
    width: ${(props) => props.$size}px;
    height: ${(props) => props.$size}px;
    min-width: ${(props) => props.$size}px;
    border-radius: 50%;
    background-color: ${(props) => props.$bg};
    align-items: center;
    justify-content: center;
    overflow: hidden;

    span {
        color: white;
        font-weight: 700;
        font-size: ${(props) => props.$size * 0.38}px;
    }

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;
