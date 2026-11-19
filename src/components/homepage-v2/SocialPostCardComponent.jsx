import styled from "styled-components";
import { FiHeart, FiMessageCircle, FiShare2, FiBookmark } from "react-icons/fi";
import CardComponent from "./ui/CardComponent";
import { colors } from "./ui/colors";

function SocialPostCardComponent() {
    return (
        <CardComponent title="Post das redes">
            <PostHeader>
                <Logo>A</Logo>
                <HeaderText>
                    <strong>Accerte Tecnologia</strong>
                    <span>@acerte_tecnologia • 2h</span>
                </HeaderText>
            </PostHeader>

            <PostText>
                Tecnologia é sobre pessoas. É por elas que seguimos inovando todos os dias. 💙 #SomosAccerte
            </PostText>

            <PostImage />

            <Actions>
                <FiHeart size={18} />
                <FiMessageCircle size={18} />
                <FiShare2 size={18} />
                <FiBookmark size={18} style={{ marginLeft: "auto" }} />
            </Actions>
        </CardComponent>
    );
}

export default SocialPostCardComponent;

const PostHeader = styled.div`
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
`;

const Logo = styled.div`
    width: 36px;
    height: 36px;
    min-width: 36px;
    border-radius: 50%;
    background-color: ${colors.navy};
    color: white;
    font-weight: 700;
    align-items: center;
    justify-content: center;
`;

const HeaderText = styled.div`
    flex-direction: column;
    gap: 1px;

    strong {
        text-align: left;
        font-size: 14px;
        color: ${colors.text};
    }

    span {
        font-size: 12px;
        color: ${colors.textMuted};
    }
`;

const PostText = styled.p`
    text-align: left;
    font-size: 13.5px;
    color: ${colors.text};
    line-height: 19px;
    margin-bottom: 14px;
`;

const PostImage = styled.div`
    height: 150px;
    border-radius: 12px;
    margin-bottom: 14px;
    background: linear-gradient(135deg, ${colors.navy} 0%, ${colors.blue} 100%);
`;

const Actions = styled.div`
    align-items: center;
    gap: 18px;
    color: ${colors.textMuted};
`;
