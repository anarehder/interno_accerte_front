import styled from "styled-components";
import { FiChevronRight } from "react-icons/fi";
import { colors } from "./colors";

function CardComponent({ icon, title, titleColor, showAll = true, onShowAll, flex, children }) {
    return (
        <CardWrapper $flex={flex}>
            <CardHeader>
                <CardTitle $color={titleColor}>
                    {icon}
                    {title}
                </CardTitle>
                {showAll && (
                    <SeeAll onClick={onShowAll}>
                        Ver todos <FiChevronRight size={14} />
                    </SeeAll>
                )}
            </CardHeader>
            <CardBody>{children}</CardBody>
        </CardWrapper>
    );
}

export default CardComponent;

const CardWrapper = styled.div`
    flex: ${(props) => props.$flex || "1 1 0"};
    flex-direction: column;
    background-color: ${colors.bgCard};
    border-radius: 16px;
    box-shadow: 0px 2px 10px rgba(15, 27, 51, 0.06);
    padding: 20px;
    min-width: 0;
`;

const CardHeader = styled.div`
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
`;

const CardTitle = styled.h3`
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${(props) => props.$color || colors.text};
    font-size: 17px;
    font-weight: 700;
    text-align: left;

    svg {
        min-width: 18px;
    }
`;

const SeeAll = styled.span`
    display: flex;
    align-items: center;
    gap: 4px;
    color: ${colors.textMuted};
    font-size: 13px;
    font-weight: 500;
    width: fit-content;
    white-space: nowrap;
    cursor: pointer;

    &:hover {
        color: ${colors.blue};
    }
`;

export const CardBody = styled.div`
    flex-direction: column;
`;
