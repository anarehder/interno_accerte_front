import styled from "styled-components";
import { colors } from "./colors";

export const PrimaryButton = styled.button`
    background-color: ${colors.blue};
    color: white;
    border: none;
    border-radius: 24px;
    padding: 12px 24px;
    font-size: 15px;
    font-weight: 600;
    width: fit-content;

    &:hover {
        background-color: ${colors.blueLight};
    }
`;

export const GhostButton = styled.button`
    background-color: transparent;
    color: white;
    border: 1.5px solid white;
    border-radius: 24px;
    padding: 11px 22px;
    font-size: 15px;
    font-weight: 600;
    width: fit-content;

    &:hover {
        background-color: rgba(255, 255, 255, 0.12);
    }
`;

export const LinkButton = styled.a`
    display: flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    color: ${colors.textMuted};
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;

    &:hover {
        color: ${colors.blue};
    }
`;

export const IconCircleButton = styled.button`
    width: 42px;
    height: 42px;
    min-width: 42px;
    border-radius: 50%;
    background-color: ${(props) => props.$bg || colors.bgPage};
    border: none;
    align-items: center;
    justify-content: center;
    padding: 0;
    color: ${(props) => props.$color || colors.text};
`;
