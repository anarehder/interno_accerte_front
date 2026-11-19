import styled from "styled-components";
import { useState } from "react";
import { colors } from "./ui/colors";

const MOODS = [
    { emoji: "😄", color: colors.teal },
    { emoji: "🙂", color: "#7FD39B" },
    { emoji: "😐", color: colors.yellow },
    { emoji: "🙁", color: colors.orange },
    { emoji: "😠", color: colors.red },
];

function HumorCardComponent() {
    const [selected, setSelected] = useState(null);

    return (
        <CardWrapper>
            <TextBlock>
                <h3>Como está o seu humor hoje?</h3>
                <p>Conte para gente!</p>
            </TextBlock>

            <MoodRow>
                {MOODS.map((mood, index) => (
                    <MoodButton key={index} $color={mood.color} $selected={selected === index} onClick={() => setSelected(index)}>
                        {mood.emoji}
                    </MoodButton>
                ))}
            </MoodRow>

            <SubmitButton>Responder</SubmitButton>
        </CardWrapper>
    );
}

export default HumorCardComponent;

const CardWrapper = styled.div`
    flex: 1;
    flex-direction: column;
    justify-content: space-between;
    background-color: ${colors.bgCard};
    border-radius: 20px;
    box-shadow: 0px 2px 10px rgba(15, 27, 51, 0.06);
    padding: 24px;
    gap: 20px;
`;

const TextBlock = styled.div`
    flex-direction: column;
    gap: 4px;

    h3 {
        text-align: left;
        font-size: 18px;
        font-weight: 700;
        color: ${colors.text};
    }

    p {
        text-align: left;
        font-size: 13.5px;
        color: ${colors.textMuted};
    }
`;

const MoodRow = styled.div`
    justify-content: space-between;
    gap: 8px;
`;

const MoodButton = styled.button`
    width: 44px;
    height: 44px;
    min-width: 44px;
    border-radius: 50%;
    background-color: ${(props) => props.$color};
    border: 2.5px solid ${(props) => (props.$selected ? colors.navy : "transparent")};
    font-size: 20px;
    padding: 0;
    align-items: center;
    justify-content: center;
`;

const SubmitButton = styled.button`
    width: 100%;
    background-color: ${colors.blue};
    color: white;
    border: none;
    border-radius: 24px;
    padding: 13px;
    font-size: 15px;
    font-weight: 600;
    justify-content: center;

    &:hover {
        background-color: ${colors.blueLight};
    }
`;
