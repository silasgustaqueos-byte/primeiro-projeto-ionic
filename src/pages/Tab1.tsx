import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <><IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 1</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 1</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ExploreContainer name="Tab 1 page" />
      </IonContent>
      <IonCard>
      <IonCardHeader>
        <IonCardTitle>Cartão de  Mensagem</IonCardTitle>
        <IonCardSubtitle>Segundo Título do Cartão</IonCardSubtitle>
      </IonCardHeader>
      <IonCardContent>Aqui é onde escreve um pequeno texto de descrição para o conteúdo do cartão.</IonCardContent>
    </IonCard>
    </IonPage>
    
      </>
  );
};

export default Tab1;
