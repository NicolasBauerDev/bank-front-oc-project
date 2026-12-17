import './Home.scss';
import Hero from '../../components/Hero/Hero';
import FeatureItem from '../../components/FeatureItem/FeatureItem';
import iconChat from '../../assets/img/icon-chat.png';
import iconMoney from '../../assets/img/icon-money.png';
import iconSecurity from '../../assets/img/icon-security.png';

export default function Home() {
  return (
    <main className="main">
      <Hero
        subtitles={['No fees.', 'No minimum deposit.', 'High interest rates.']}
        text="Open a savings account with Argent Bank today!"
      />
      <section className="features">
        <h2 className="sr-only">Features</h2>
        <FeatureItem
          title="You are our #1 priority"
          text="Need to talk to a representative? You can get in touch through our 24/7 chat or through a phone call in less than 5 minutes."
          icon={iconChat}
          alt="Support Icon"
        />
        <FeatureItem
          title="More savings means higher rates"
          text="The more you save with us, the higher your interest rate will be!"
          icon={iconMoney}
          alt="Money Icon"
        />
        <FeatureItem
          title="Security you can trust"
          text="We use top of the line encryption to make sure your data and money is always safe."
          icon={iconSecurity}
          alt="Security Icon"
        />
      </section>
    </main>
  );
}
