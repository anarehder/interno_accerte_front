import styled from "styled-components";
import { FiSearch, FiBell, FiMessageCircle, FiChevronDown } from "react-icons/fi";
import AvatarComponent from "./ui/AvatarComponent";
import { colors } from "./ui/colors";

function TopBarComponent({ userName = "Gabriela", userRole = "Marketing", notificationsCount = 3 }) {
    return (
        <TopBarWrapper>
            <SearchBar>
                <FiSearch size={18} color={colors.textLight} />
                <input placeholder="O que você procura?" />
            </SearchBar>

            <RightArea>
                <IconButton>
                    <FiBell size={20} />
                    {notificationsCount > 0 && <Badge>{notificationsCount}</Badge>}
                </IconButton>

                <IconButton>
                    <FiMessageCircle size={20} />
                </IconButton>

                <Divider />

                <UserBlock>
                    <AvatarComponent name={userName} size={40} />
                    <UserInfo>
                        <strong>Olá, {userName}!</strong>
                        <span>{userRole}</span>
                    </UserInfo>
                    <FiChevronDown size={18} color={colors.textMuted} />
                </UserBlock>
            </RightArea>
        </TopBarWrapper>
    );
}

export default TopBarComponent;

const TopBarWrapper = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 18px 32px;
    background-color: ${colors.bgCard};
    border-bottom: 1px solid ${colors.border};
`;

const SearchBar = styled.div`
    flex: 1;
    max-width: 520px;
    align-items: center;
    gap: 10px;
    background-color: ${colors.bgPage};
    border-radius: 24px;
    padding: 12px 20px;

    input {
        flex: 1;
        font-size: 14.5px;
        font-weight: 400;

        &::placeholder {
            color: ${colors.textLight};
            font-weight: 400;
        }
    }
`;

const RightArea = styled.div`
    width: fit-content;
    align-items: center;
    gap: 18px;
`;

const IconButton = styled.button`
    position: relative;
    width: 40px;
    height: 40px;
    min-width: 40px;
    border-radius: 50%;
    background-color: transparent;
    border: none;
    align-items: center;
    justify-content: center;
    color: ${colors.text};

    &:hover {
        background-color: ${colors.bgPage};
    }
`;

const Badge = styled.span`
    display: flex;
    position: absolute;
    top: 2px;
    right: 2px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    border-radius: 8px;
    background-color: ${colors.red};
    color: white;
    font-size: 10px;
    font-weight: 700;
    align-items: center;
    justify-content: center;
`;

const Divider = styled.div`
    width: 1px;
    height: 28px;
    background-color: ${colors.border};
`;

const UserBlock = styled.div`
    width: fit-content;
    align-items: center;
    gap: 10px;
    cursor: pointer;
`;

const UserInfo = styled.div`
    flex-direction: column;
    gap: 1px;

    strong {
        font-size: 14px;
        color: ${colors.text};
    }

    span {
        font-size: 12.5px;
        color: ${colors.textMuted};
    }
`;
