import styled from "styled-components";
import SidebarComponent from "../components/homepage-v2/SidebarComponent";
import TopBarComponent from "../components/homepage-v2/TopBarComponent";
import HeroBannerComponent from "../components/homepage-v2/HeroBannerComponent";
import HumorCardComponent from "../components/homepage-v2/HumorCardComponent";
import RecognitionCardComponent from "../components/homepage-v2/RecognitionCardComponent";
import NoticesCardComponent from "../components/homepage-v2/NoticesCardComponent";
import BirthdaysCardComponent from "../components/homepage-v2/BirthdaysCardComponent";
import WorkAnniversariesCardComponent from "../components/homepage-v2/WorkAnniversariesCardComponent";
import SocialPostCardComponent from "../components/homepage-v2/SocialPostCardComponent";
import EventsAgendaCardComponent from "../components/homepage-v2/EventsAgendaCardComponent";
import PhotoGalleryCardComponent from "../components/homepage-v2/PhotoGalleryCardComponent";
import FooterComponent from "../components/homepage-v2/FooterComponent";
import { colors } from "../components/homepage-v2/ui/colors";

const HomePageV2 = () => {
    return (
        <Container>
            <SidebarComponent />

            <MainArea>
                <TopBarComponent />

                <Content>
                    <HeroRow>
                        <HeroBannerComponent />
                        <HumorCardComponent />
                    </HeroRow>

                    <CardsRow>
                        <RecognitionCardComponent />
                        <NoticesCardComponent />
                        <BirthdaysCardComponent />
                        <WorkAnniversariesCardComponent />
                    </CardsRow>

                    <CardsRow>
                        <SocialPostCardComponent />
                        <EventsAgendaCardComponent />
                        <PhotoGalleryCardComponent />
                    </CardsRow>
                </Content>

                <FooterComponent />
            </MainArea>
        </Container>
    );
};

export default HomePageV2;

const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    align-items: flex-start;
    background-color: ${colors.bgPage};
`;

const MainArea = styled.div`
    flex: 1;
    flex-direction: column;
    min-width: 0;
`;

const Content = styled.div`
    flex-direction: column;
    gap: 20px;
    padding: 28px 32px;
`;

const HeroRow = styled.div`
    gap: 20px;
    align-items: stretch;

    @media (max-width: 1100px) {
        flex-direction: column;
    }
`;

const CardsRow = styled.div`
    gap: 20px;
    align-items: stretch;

    @media (max-width: 1100px) {
        flex-direction: column;
    }
`;
