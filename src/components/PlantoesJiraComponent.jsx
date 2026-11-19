import styled from 'styled-components';
import { useState, useEffect, useMemo } from "react";
import apiService from '../services/apiService';

function PlantoesJiraComponent({ id, nome, currentDay, duration }) {
    const [periodos, setPeriodos] = useState([]);
    const [nameColor, setNameColor] = useState({});
    const [carregando, setCarregando] = useState(true);
    const [weekMinutes, setWeekMinutes] = useState(duration * 24 * 60);
    const now = new Date();
    const colors = [
        '#123e8c', '#c13232', '#e48e05', '#3D3D3D', '#009595', '#FFFFFF', '#AF5F5F'
    ];

    const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);

    useEffect(() => {
        const fetchEntries = async () => {
            try {
                setCarregando(true);
                const novaData = new Date(currentDay);
                novaData.setDate(novaData.getDate() + duration);
                const params = `id=${id}&since=${currentDay.toISOString()}&until=${novaData.toISOString()}`;
                const response = await apiService.getEscalaJira(params);
                const periodosRecebidos = response.data.periodos || [];
                setWeekMinutes(duration * 24 * 60);
                setPeriodos(periodosRecebidos);

                const corPorNome = {};
                const nomesUnicos = [...new Set(periodosRecebidos.map((p) => p.responsavel?.nome))];
                nomesUnicos.forEach((n, index) => {
                    corPorNome[n] = colors[index % colors.length];
                });
                setNameColor(corPorNome);
                setCarregando(false);
            } catch (error) {
                console.error("Erro ao buscar escala do Jira", error);
                setCarregando(false);
            }
        };

        fetchEntries();
    }, [id, currentDay, duration]);

    const formatDate = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear()).slice(-2);
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');

        return `${day}/${month}/${year} ${hours}:${minutes}`;
    };

    const formatHour = (date) => {
        const hours = String(date.getHours()).padStart(2, '0');
        return `${hours}h`;
    };

    const formatPhone = (phone) => {
        if (!phone) return '';
        let digits = phone.replace(/\D/g, '');
        if (digits.length > 11 && digits.startsWith('55')) {
            digits = digits.slice(2);
        }
        if (digits.length === 11) {
            return `(${digits.slice(0, 2)})${digits.slice(2, 7)}-${digits.slice(7)}`;
        }
        if (digits.length === 10) {
            return `(${digits.slice(0, 2)})${digits.slice(2, 6)}-${digits.slice(6)}`;
        }
        return phone;
    };

    const atual = periodos.find((p) => now >= new Date(p.inicio) && now < new Date(p.fim));

    // junta períodos consecutivos do mesmo responsável para não repetir o nome em blocos adjacentes
    const periodosMesclados = useMemo(() => {
        const ordenados = [...periodos].sort((a, b) => new Date(a.inicio) - new Date(b.inicio));
        const mesclados = [];
        ordenados.forEach((p) => {
            const anterior = mesclados[mesclados.length - 1];
            const mesmoResponsavel = anterior &&
                (anterior.responsavel?.accountId ?? anterior.responsavel?.nome) === (p.responsavel?.accountId ?? p.responsavel?.nome);
            const contiguo = anterior && new Date(anterior.fim).getTime() === new Date(p.inicio).getTime();

            if (anterior && mesmoResponsavel && contiguo) {
                anterior.fim = p.fim;
            } else {
                mesclados.push({ ...p });
            }
        });
        return mesclados;
    }, [periodos]);

    return (
        <PageContainer>
            {!carregando && nome &&
                <ScaleName>
                    <div>{nome}</div>
                    <div></div>
                    <div>Agora ({formatDate(now)}): {atual?.responsavel?.nome || '-'}</div>
                </ScaleName>}
            {(!carregando && periodos.length > 0) &&
                <EscalaWrapper>
                    <HeaderWrapper>
                        {[...Array(duration)].map((_, index) => {
                            const date = new Date(currentDay);
                            date.setDate(date.getDate() + index);

                            const diaPort = date.toLocaleDateString('pt-BR', { weekday: 'short' });
                            const dia = String(date.getDate()).padStart(2, '0');
                            const mes = String(date.getMonth() + 1).padStart(2, '0');

                            return (
                                <DayBlock key={index * 10}>
                                    {capitalize(diaPort).slice(0, 3)} - {`${dia}/${mes}`}
                                </DayBlock>
                            );
                        })}
                    </HeaderWrapper>
                    <Timeline>
                        {periodos.map((p) => {
                            const start = new Date(p.inicio);
                            const end = new Date(p.fim);
                            const diffStart = Math.floor((start - currentDay) / (1000 * 60));
                            const diffEnd = Math.floor((end - currentDay) / (1000 * 60));
                            const startPercent = Math.max((diffStart / weekMinutes) * 100, 0);
                            const endPercent = Math.min((diffEnd / weekMinutes) * 100, 100);
                            const width = endPercent - startPercent;

                            return (
                                <HourBlock key={p.inicio} start={startPercent} width={width}>
                                    <div>{formatHour(start)} </div> <div>{formatHour(end)}</div>
                                </HourBlock>);
                        })}
                    </Timeline>
                    <Timeline>
                        {periodosMesclados.map((p) => {
                            const start = new Date(p.inicio);
                            const end = new Date(p.fim);
                            const diffStart = Math.floor((start - currentDay) / (1000 * 60));
                            const diffEnd = Math.floor((end - currentDay) / (1000 * 60));
                            const startPercent = Math.max((diffStart / weekMinutes) * 100, 0);
                            const endPercent = Math.min((diffEnd / weekMinutes) * 100, 100);
                            const width = endPercent - startPercent;
                            const phone = formatPhone(p.responsavel?.telefone);
                            const responsavelNome = p.responsavel?.nome || '';

                            return (
                                <TimeBlock
                                    key={p.fim}
                                    start={startPercent}
                                    width={width}
                                    color={nameColor[responsavelNome]}
                                >
                                    <NameLine>{responsavelNome}</NameLine>
                                    {phone && <PhoneLine>{phone}</PhoneLine>}
                                    <HoverTooltip className="phone-tooltip">
                                        <TooltipName>{responsavelNome}</TooltipName>
                                        {phone && <TooltipPhone>{phone}</TooltipPhone>}
                                    </HoverTooltip>
                                </TimeBlock>
                            );
                        })}
                    </Timeline>
                </EscalaWrapper>
            }
        </PageContainer>
    )
}

export default PlantoesJiraComponent;

const PageContainer = styled.div`
    width: 94%;
    position: relative;
    justify-content: center;
    flex-direction: column;
    margin-bottom: 20px;
`

const ScaleName = styled.div`
  font-weight: bold;
  justify-content: space-between;
  align-items: center;
  font-size: 20px;
  margin: 5px 20px;

  div:nth-child(2){
    justify-content: center;
  }
  div:nth-child(3){
    font-weight: 500;
    font-size: 15px;
    justify-content: flex-end;
  }
`;

const EscalaWrapper = styled.div`
  padding: 0.5rem;
  flex-direction: column;
  height: 110px;
`;
const HeaderWrapper = styled.div`
  display: flex;
  border-bottom: 1px solid #ccc;
  align-items: center;
  justify-content: center;
`;

const DayBlock = styled.div`
  text-align: center;
  height: 25px;
  padding: 6px 0;
  font-weight: bold;
  font-size: 15px;
  border: 1px solid gray;
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  background: linear-gradient(to bottom, white, #F0F5F9);
  justify-content: center;
`;

const Timeline = styled.div`
    position: relative;
    width: 100%;
`;

const TimeBlock = styled.div`
    position: absolute;
    top: 18px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    color: white;
    line-height: 1.1;
    overflow: hidden;
    padding: 0 5px;
    height: 50px;
    background-color: ${({ color }) => color || "#ccc"};
    left: ${({ start }) => `${start}%`};
    width: ${({ width }) => `${width}%`};
    border-radius: 5px;
    cursor: default;

    &:hover {
        overflow: visible;
        z-index: 5;
    }

    &:hover .phone-tooltip {
        opacity: 1;
        visibility: visible;
    }
`;

const NameLine = styled.div`
    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 16px;
`;

const PhoneLine = styled.div`
    width: 100%;
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 5px;
    font-weight: bold;
`;

const HoverTooltip = styled.div`
    position: absolute;
    bottom: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #222;
    color: #fff;
    padding: 14px 22px;
    min-width: 160px;
    border-radius: 10px;
    white-space: nowrap;
    text-align: center;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.15s ease;
    z-index: 10;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);

    &::after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-width: 6px;
        border-style: solid;
        border-color: #222 transparent transparent transparent;
    }
`;

const TooltipName = styled.div`
    font-size: 16px;
    font-weight: bold;
`;

const TooltipPhone = styled.div`
    font-size: 16px;
    font-weight: normal;
    margin-top: 4px;
`;

const HourBlock = styled.div`
    position: absolute;
    align-items: center;
    top: 3px;
    font-size: 11px;
    justify-content: space-between;
    color: black;
    border-radius: 1px !important;
    height: 10px;
    margin: 2px;
    gap: 5px;
    left: ${({ start }) => `${start}%`};
    width: ${({ width }) => `${width}%`};
    div:first-child{
        justify-content: flex-start;
    }
    div:nth-child(2){
        justify-content: flex-end;
  }
`;
