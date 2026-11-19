import styled from "styled-components";
import { FiCalendar } from "react-icons/fi";
import CardComponent from "./ui/CardComponent";
import { LinkButton } from "./ui/ButtonComponent";
import { colors } from "./ui/colors";

const EVENTS = [
    {
        day: "12",
        month: "JUN",
        title: "Workshop: IA aplicada ao negócio",
        place: "Auditório Accerte",
        time: "14h00",
    },
    {
        day: "19",
        month: "JUN",
        title: "Papo Reto Accerte",
        place: "Camarote 250",
        time: "16h00",
    },
    {
        day: "28",
        month: "JUN",
        title: "Treinamento: Segurança da informação",
        place: "Online – Teams",
        time: "09h00",
    },
];

function EventsAgendaCardComponent() {
    return (
        <CardComponent title="Agenda de eventos">
            <EventList>
                {EVENTS.map((event) => (
                    <EventItem key={event.title}>
                        <DateBox>
                            <strong>{event.day}</strong>
                            <span>{event.month}</span>
                        </DateBox>
                        <TextBlock>
                            <h4>{event.title}</h4>
                            <p>{event.place}</p>
                        </TextBlock>
                        <Time>{event.time}</Time>
                    </EventItem>
                ))}
            </EventList>

            <Footer>
                <LinkButton>
                    <FiCalendar size={14} /> Ver calendário completo
                </LinkButton>
            </Footer>
        </CardComponent>
    );
}

export default EventsAgendaCardComponent;

const EventList = styled.div`
    flex-direction: column;
    gap: 16px;
`;

const EventItem = styled.div`
    align-items: center;
    gap: 12px;
`;

const DateBox = styled.div`
    width: 46px;
    height: 46px;
    min-width: 46px;
    border-radius: 10px;
    background-color: ${colors.navy};
    color: white;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    strong {
        font-size: 16px;
        line-height: 18px;
    }

    span {
        font-size: 9px;
        font-weight: 600;
        letter-spacing: 0.5px;
    }
`;

const TextBlock = styled.div`
    flex: 1;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    h4 {
        text-align: left;
        font-size: 13.5px;
        font-weight: 700;
        color: ${colors.text};
    }

    p {
        text-align: left;
        font-size: 12px;
        color: ${colors.textMuted};
    }
`;

const Time = styled.span`
    width: fit-content;
    white-space: nowrap;
    font-size: 12px;
    font-weight: 600;
    color: ${colors.textMuted};
`;

const Footer = styled.div`
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px solid ${colors.border};
    justify-content: center;
`;
