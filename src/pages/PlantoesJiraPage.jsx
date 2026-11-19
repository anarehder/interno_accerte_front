import { useEffect, useState } from "react";
import styled from "styled-components";
import PlantoesJiraComponent from "../components/PlantoesJiraComponent";
import HeaderNewComponent from '../components/basic/HeaderNewComponent';
import { useRef } from 'react';
import { toPng } from "html-to-image";
import download from "downloadjs";
import { useAuth } from "../contexts/AuthContext";

const USUARIOS_PERMITIDOS = ['ana.rehder@accerte.com.br', 'daniel.garcia@accerte.com.br'];

const PlantoesJiraPage = () => {
  const { user } = useAuth();
  const [duration, setDuration] = useState(7);
  const [currentDay, setCurrentDay] = useState(new Date(new Date().setHours(0, 0, 0, 0)));
  const [lastDay, setLastDay] = useState(() => {
    const data = new Date(currentDay);
    data.setDate(data.getDate() + duration);
    return data;
  });
  const [ocultarControles, setOcultarControles] = useState(false);
  const imageRef = useRef(null);

  const scales = [
    { id: "1be8c89b-4690-41d8-ab92-a9693eb58169", nome: "Multicloud" },
    { id: "29361cef-2edf-4ab6-b2e4-4892cce3b210", nome: "Servidores" },
    { id: "361fe464-e410-45f4-8961-2146f7e1ce31", nome: "Monitoramento" },
    { id: "3c55e9ce-c203-456c-a2e8-bdf31619380e", nome: "SI/Redes" },
    { id: "49633024-c77c-45cd-b056-6916eabb44e1", nome: "N1" },
    { id: "580ad948-225c-4c4d-b686-756c573b8bb8", nome: "Banco de Dados" },
    { id: "fc66de4f-f2ff-45d6-bfb9-1a03bd58371c", nome: "SOC" },
  ];

  useEffect(() => {
    const novaData = new Date(currentDay);
    novaData.setDate(novaData.getDate() + duration);
    setLastDay(novaData);
  }, [currentDay, duration]);

  const handleNextDay = () => {
    setCurrentDay(prev => {
      const novaData = new Date(prev);
      novaData.setDate(novaData.getDate() + 1);
      return novaData;
    });
  };

  const handlePreviousDay = () => {
    setCurrentDay(prev => {
      const novaData = new Date(prev);
      novaData.setDate(novaData.getDate() - 1);
      return novaData;
    });
  };

  const goToPreviousWeek = () => {
    setCurrentDay(prev => {
      const novaData = new Date(prev);
      novaData.setDate(novaData.getDate() - duration);
      return novaData;
    });
  };

  const goToNextWeek = () => {
    setCurrentDay(prev => {
      const novaData = new Date(prev);
      novaData.setDate(novaData.getDate() + duration);
      return novaData;
    });
  };

  const handleChangeDuration = (novaDuracao) => {
    setDuration(novaDuracao);
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}`;
  };

  const formatDate2 = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${day}-${month}`;
  };

  const handleDownload = () => {
    setOcultarControles(true);
  };

  useEffect(() => {
    if (!ocultarControles) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (imageRef.current) {
          toPng(imageRef.current, { quality: 1 })
            .then((dataUrl) => {
              download(dataUrl, `Escala_Plantoes_Jira-${formatDate2(currentDay)}-${formatDate2(lastDay)}.png`, "image/png");
            })
            .catch((error) => {
              console.error("Erro ao gerar a imagem:", error);
            })
            .finally(() => {
              setOcultarControles(false);
            });
        } else {
          setOcultarControles(false);
        }
      });
    });
  }, [ocultarControles]);

  if (!USUARIOS_PERMITIDOS.includes(user?.mail?.toLowerCase())) {
    return (
      <Container>
        <HeaderNewComponent pageTitle={"Escala Plantões Sustentação (Jira)"} />
        <AcessoNegado>Você não tem permissão para acessar esta página.</AcessoNegado>
      </Container>
    );
  }

  return (
    <>
      <Button onClick={handleDownload}>
        Baixar Escala
      </Button>
      <Container ref={imageRef}>
        <HeaderNewComponent pageTitle={"Escala Plantões Sustentação (Jira)"} />
        <WeekHeader>
          <NavGroup $hidden={ocultarControles}>
            <button onClick={goToPreviousWeek}> ⏮ Semana Anterior</button>
            <button onClick={handlePreviousDay}>◀ Dia Anterior</button>
          </NavGroup>
          <CenterBlock>
            <h2>Datas: {formatDate(currentDay)} – {formatDate(lastDay)}</h2>
            <DurationToggle $hidden={ocultarControles}>
              <button
                className={`duration-btn${duration === 4 ? ' active' : ''}`}
                onClick={() => handleChangeDuration(4)}
              >
                4 dias
              </button>
              <button
                className={`duration-btn${duration === 7 ? ' active' : ''}`}
                onClick={() => handleChangeDuration(7)}
              >
                7 dias
              </button>
            </DurationToggle>
          </CenterBlock>
          <NavGroup $hidden={ocultarControles}>
            <button onClick={handleNextDay}>Próximo Dia ▶</button>
            <button onClick={goToNextWeek}> Próxima Semana ⏭</button>
          </NavGroup>

        </WeekHeader>
        {scales.map((s) => (
          <PlantoesJiraComponent key={s.id} id={s.id} nome={s.nome} currentDay={currentDay} lastDay={lastDay} duration={duration} />
        ))}
      </Container>
    </>
  );
};

export default PlantoesJiraPage;


const Container = styled.div`
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    color: #555;
    margin-bottom: 30px;
    background-color: #F0F5F9;
`;

const AcessoNegado = styled.div`
    width: 100%;
    justify-content: center;
    text-align: center;
    font-size: 18px;
    color: #555;
    margin-top: 60px;
`;


const WeekHeader = styled.div`
  max-width: 90%;
  align-items: center;
  margin-top: 20px;
  margin-bottom: 30px;
  min-height: 65px;
  justify-content: space-between;
  button{
    max-width: 180px;
    font-size: 15px;
    justify-content: center;
    padding: 12px;
    border: none;
    border-radius: 6px;
    background: #123e8c;
    color: #fff;
    cursor: pointer;
  }
`;

const NavGroup = styled.div`
  display: ${({ $hidden }) => ($hidden ? 'none' : 'flex')};
  gap: 5px;
  justify-content: center;
  width: 300px;
`;

const CenterBlock = styled.div`
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 18px;
  width: 100%;
`;

const DurationToggle = styled.div`
  display: ${({ $hidden }) => ($hidden ? 'none' : 'flex')};
  gap: 0;
  width: auto;
  border: 1px solid #999;
  border-radius: 6px;
  overflow: hidden;

  button.duration-btn {
    max-width: none;
    padding: 6px 14px;
    font-size: 13px;
    border: none;
    border-radius: 0;
    background: #fff;
    color: #555;
    cursor: pointer;
  }

  button.duration-btn:first-child {
    border-right: 1px solid #999;
  }

  button.duration-btn.active {
    background: #123e8c;
    color: #fff;
    font-weight: bold;
  }
`;

const Button = styled.button`
    width: 80px;
    justify-content: center;
    position: absolute;
    right: 5%;
    top: 30px;
    font-size: 15px;
    z-index: 3;
    border: none;
    border-radius: 6px;
    padding: 8px;
    background: #123e8c;
    color: #fff;
    cursor: pointer;
`;
