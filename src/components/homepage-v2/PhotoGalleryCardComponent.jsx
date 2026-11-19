import styled from "styled-components";
import CardComponent from "./ui/CardComponent";
import { colors } from "./ui/colors";

const TOP_ROW = 3;
const BOTTOM_ROW = 3;

function PhotoGalleryCardComponent({ totalPhotos = 30 }) {
    const remaining = totalPhotos - TOP_ROW - BOTTOM_ROW;

    return (
        <CardComponent title="Galeria de fotos" showAll flex="1.3 1 0">
            <GalleryGrid>
                <Row>
                    {Array.from({ length: TOP_ROW }).map((_, index) => (
                        <Photo key={`top-${index}`} $index={index} />
                    ))}
                </Row>
                <Row>
                    {Array.from({ length: BOTTOM_ROW }).map((_, index) => (
                        <Photo key={`bottom-${index}`} $index={index + TOP_ROW} />
                    ))}
                    <MorePhotos>+{remaining} fotos</MorePhotos>
                </Row>
            </GalleryGrid>
        </CardComponent>
    );
}

export default PhotoGalleryCardComponent;

const GalleryGrid = styled.div`
    flex-direction: column;
    gap: 8px;
`;

const Row = styled.div`
    gap: 8px;
`;

const Photo = styled.div`
    flex: 1;
    height: 90px;
    border-radius: 10px;
    background: linear-gradient(
        135deg,
        ${(props) => [colors.navy, colors.blue, colors.teal, colors.purple][props.$index % 4]} 0%,
        ${(props) => [colors.blue, colors.cyan, colors.green, colors.pink][props.$index % 4]} 100%
    );
`;

const MorePhotos = styled.div`
    flex: 1;
    height: 90px;
    border-radius: 10px;
    background-color: ${colors.navy};
    color: white;
    font-size: 13px;
    font-weight: 700;
    align-items: center;
    justify-content: center;
    text-align: center;
`;
