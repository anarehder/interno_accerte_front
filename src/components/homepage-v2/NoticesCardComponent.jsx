import styled from "styled-components";
import { FiVolume2, FiShield, FiGift, FiChevronRight } from "react-icons/fi";
import CardComponent from "./ui/CardComponent";
import { colors } from "./ui/colors";

const NOTICES = [
    {
        icon: FiVolume2,
        color: colors.blue,
        title: "Recesso de fim de ano",
        description: "Confira o funcionamento da empresa entre os dias 23/12 e 02/01.",
    },
    {
        icon: FiShield,
        color: colors.teal,
        title: "LGPD: atenção redobrada",
        description: "Reforce os cuidados com dados e informações internas.",
    },
    {
        icon: FiGift,
        color: colors.pink,
        title: "Pesquisa de clima",
        description: "Sua opinião é muito importante! Participe até 30/06.",
    },
];

function NoticesCardComponent() {
    return (
        <CardComponent title="Avisos importantes">
            <NoticeList>
                {NOTICES.map((notice) => {
                    const Icon = notice.icon;
                    return (
                        <NoticeItem key={notice.title}>
                            <IconWrapper $color={notice.color}>
                                <Icon size={18} />
                            </IconWrapper>
                            <TextBlock>
                                <h4>{notice.title}</h4>
                                <p>{notice.description}</p>
                            </TextBlock>
                            <FiChevronRight size={16} color={colors.textLight} />
                        </NoticeItem>
                    );
                })}
            </NoticeList>
        </CardComponent>
    );
}

export default NoticesCardComponent;

const NoticeList = styled.div`
    flex-direction: column;
    gap: 16px;
`;

const NoticeItem = styled.div`
    align-items: center;
    gap: 12px;
`;

const IconWrapper = styled.div`
    width: 38px;
    height: 38px;
    min-width: 38px;
    border-radius: 10px;
    background-color: ${(props) => props.$color}1A;
    color: ${(props) => props.$color};
    align-items: center;
    justify-content: center;
`;

const TextBlock = styled.div`
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    h4 {
        text-align: left;
        font-size: 14px;
        font-weight: 700;
        color: ${colors.text};
    }

    p {
        text-align: left;
        font-size: 12px;
        color: ${colors.textMuted};
        line-height: 16px;
    }
`;
