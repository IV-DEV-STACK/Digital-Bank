import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const transactions = [
  {
    id: '1',
    title: 'Mercado Boa Compra',
    category: 'Alimentação · Hoje, 14:32',
    amount: '- R$ 86,40',
    icon: '🛒',
    color: '#FFF1E8',
  },
  {
    id: '2',
    title: 'Salário',
    category: 'Transferência recebida · Hoje, 09:15',
    amount: '+ R$ 4.500,00',
    icon: '↙',
    color: '#E8F7EF',
    incoming: true,
  },
  {
    id: '3',
    title: 'Café Aurora',
    category: 'Restaurantes · Ontem, 16:48',
    amount: '- R$ 18,50',
    icon: '☕',
    color: '#FCE8EA',
  },
];

const shortcuts = [
  { label: 'Pix', icon: '⤴', color: '#FCE8EA' },
  { label: 'Transferir', icon: '⇄', color: '#E4F4F1' },
  { label: 'Pagar', icon: '▤', color: '#FFF0E3' },
  { label: 'Depositar', icon: '＋', color: '#F8ECEE' },
];

const tabs = [
  { label: 'Início', icon: '⌂' },
  { label: 'Cartões', icon: '▣' },
  { label: 'Investir', icon: '⌁' },
  { label: 'Perfil', icon: '○' },
];

const customerName = 'Ivson Batista';
const investmentHoldings = [
  {
    id: 'cdb',
    name: 'CDB liquidez diária',
    description: 'Renda fixa · Exemplo',
    amount: 'R$ 7.704,30',
    share: '60%',
    color: '#D62839',
  },
  {
    id: 'treasury',
    name: 'Tesouro Selic',
    description: 'Título público · Exemplo',
    amount: 'R$ 3.210,12',
    share: '25%',
    color: '#E9A44A',
  },
  {
    id: 'funds',
    name: 'Fundos de índice',
    description: 'Renda variável · Exemplo',
    amount: 'R$ 1.926,08',
    share: '15%',
    color: '#8B8FA8',
  },
];

const profileActions = [
  {
    id: 'personal',
    icon: '○',
    title: 'Dados pessoais',
    subtitle: 'Confira as informações da sua conta',
    feature: 'Dados pessoais',
  },
  {
    id: 'security',
    icon: '▣',
    title: 'Segurança e privacidade',
    subtitle: 'Preferências de acesso e proteção',
    feature: 'Segurança e privacidade',
  },
  {
    id: 'notifications',
    icon: '🔔',
    title: 'Notificações',
    subtitle: 'Alertas e comunicados da conta',
    feature: 'Preferências de notificações',
  },
  {
    id: 'help',
    icon: '?',
    title: 'Ajuda e suporte',
    subtitle: 'Tire dúvidas sobre a demonstração',
    feature: 'Ajuda e suporte',
  },
];

function DemoNotice({ message, onDismiss }) {
  if (!message) {
    return null;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Fechar aviso"
      onPress={onDismiss}
      style={styles.notice}
    >
      <Text style={styles.noticeIcon}>i</Text>
      <Text style={styles.noticeText}>{message}</Text>
      <Text style={styles.noticeClose}>×</Text>
    </Pressable>
  );
}

function InvestmentsScreen({ message, onDismiss, onFeature }) {
  return (
    <View style={styles.demoPage}>
      <View style={styles.greeting}>
        <Text style={styles.greetingText}>Investimentos</Text>
        <Text style={styles.greetingSubtitle}>
          Acompanhe sua carteira de exemplo
        </Text>
      </View>

      <View style={styles.investmentHero}>
        <View style={styles.cardDecorationOne} />
        <View style={styles.cardDecorationTwo} />
        <Text style={styles.investmentHeroLabel}>Total investido</Text>
        <Text style={styles.investmentHeroAmount}>R$ 12.840,50</Text>
        <View style={styles.investmentReturn}>
          <Text style={styles.investmentReturnValue}>↗ R$ 640,50 · 5,2%</Text>
          <Text style={styles.investmentReturnCaption}>no período</Text>
        </View>
        <Text style={styles.investmentHeroFootnote}>
          Valores ilustrativos, sem conexão com investimentos reais
        </Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Composição da carteira</Text>
        <Text style={styles.investmentCount}>3 exemplos</Text>
      </View>

      <View style={[styles.holdingsList, styles.surfaceShadow]}>
        {investmentHoldings.map((holding, index) => (
          <View key={holding.id} style={styles.holding}>
            <View
              style={[
                styles.holdingMarker,
                { backgroundColor: holding.color },
              ]}
            />
            <View
              style={[
                styles.holdingMain,
                index < investmentHoldings.length - 1 &&
                  styles.holdingMainBorder,
              ]}
            >
              <View style={styles.holdingTopRow}>
                <View style={styles.holdingCopy}>
                  <Text style={styles.holdingName}>{holding.name}</Text>
                  <Text style={styles.holdingDescription}>
                    {holding.description}
                  </Text>
                </View>
                <View style={styles.holdingAmountBlock}>
                  <Text style={styles.holdingAmount}>{holding.amount}</Text>
                  <Text style={styles.holdingShare}>{holding.share}</Text>
                </View>
              </View>
              <View style={styles.holdingTrack}>
                <View
                  style={[
                    styles.holdingProgress,
                    {
                      backgroundColor: holding.color,
                      width: holding.share,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => onFeature('Explorar investimentos')}
        style={({ pressed }) => [
          styles.investmentCta,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.investmentCtaText}>Conhecer opções</Text>
        <Text style={styles.investmentCtaArrow}>›</Text>
      </Pressable>

      <DemoNotice message={message} onDismiss={onDismiss} />
      <Text style={styles.disclaimer}>
        Valores fictícios · Não é recomendação nem realiza aplicações.
        Rentabilidade não garantida.
      </Text>
    </View>
  );
}

function ProfileScreen({ message, onDismiss, onFeature }) {
  return (
    <View style={styles.demoPage}>
      <View style={styles.greeting}>
        <Text style={styles.greetingText}>Meu perfil</Text>
        <Text style={styles.greetingSubtitle}>
          Seus dados e preferências
        </Text>
      </View>

      <View style={[styles.profileCard, styles.surfaceShadow]}>
        <View style={styles.profileHeader}>
          <View style={styles.profileAvatar}>
            <Text style={styles.profileAvatarText}>
              {customerName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.profileIdentity}>
            <Text style={styles.profileName}>{customerName}</Text>
            <Text style={styles.profileAccountType}>
              Conta demonstrativa Nexo
            </Text>
          </View>
          <Text style={styles.profileBadge}>DEMO</Text>
        </View>
        <View style={styles.profileDivider} />
        <View style={styles.profileAccountsRow}>
          <View style={styles.profileAccountDetails}>
            <Text style={styles.profileDetailLabel}>AGÊNCIA</Text>
            <Text style={styles.profileDetailValue}>0001</Text>
          </View>
          <View style={styles.profileAccountDetails}>
            <Text style={styles.profileDetailLabel}>CONTA</Text>
            <Text style={styles.profileDetailValue}>12345-6</Text>
          </View>
        </View>
      </View>

      <Text style={styles.profileSectionTitle}>Conta e preferências</Text>
      <View style={[styles.profileMenu, styles.surfaceShadow]}>
        {profileActions.map((action, index) => (
          <Pressable
            accessibilityRole="button"
            key={action.id}
            onPress={() => onFeature(action.feature)}
            style={({ pressed }) => [
              styles.profileMenuItem,
              index < profileActions.length - 1 &&
                styles.profileMenuItemBorder,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.profileMenuIcon}>
              <Text style={styles.profileMenuIconText}>{action.icon}</Text>
            </View>
            <View style={styles.profileMenuCopy}>
              <Text style={styles.profileMenuTitle}>{action.title}</Text>
              <Text style={styles.profileMenuSubtitle}>{action.subtitle}</Text>
            </View>
            <Text style={styles.cardActionArrow}>›</Text>
          </Pressable>
        ))}
      </View>

      <DemoNotice message={message} onDismiss={onDismiss} />
      <Text style={styles.disclaimer}>
        Perfil de demonstração · Nenhuma alteração real é realizada
      </Text>
    </View>
  );
}

function CardFace({ detailsVisible = false, showType = false }) {
  return (
    <>
      <View style={styles.bankCardGlow} />
      <View style={styles.bankCardTop}>
        <Text style={styles.bankCardBrand}>nexo</Text>
        <Text style={styles.cardContactless}>)))</Text>
      </View>
      {showType ? (
        <Text style={styles.cardType}>CRÉDITO · DÉBITO</Text>
      ) : null}
      <Text style={styles.cardNumber}>
        {detailsVisible
          ? '4242  4242  4242  4829'
          : '••••  ••••  ••••  4829'}
      </Text>
      <View style={styles.bankCardBottom}>
        <View>
          <Text style={styles.cardCaption}>TITULAR</Text>
          <Text style={styles.cardHolder}>{customerName.toUpperCase()}</Text>
        </View>
        <Text style={styles.cardNetwork}>VISA</Text>
      </View>
    </>
  );
}

export default function App() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('Início');
  const [cardFrozen, setCardFrozen] = useState(false);
  const [cardDetailsVisible, setCardDetailsVisible] = useState(false);

  function showFeature(feature) {
    setMessage(
      `${feature}: esta é uma demonstração. Nenhuma operação financeira é realizada.`,
    );
  }

  function selectTab(tab) {
    setActiveTab(tab);
    setCardDetailsVisible(false);
    setMessage('');
  }

  function toggleCardFrozen() {
    const nextCardFrozen = !cardFrozen;
    setCardFrozen(nextCardFrozen);
    setMessage(
      `Cartão ${nextCardFrozen ? 'bloqueado' : 'desbloqueado'} nesta demonstração. Nenhuma operação real foi realizada.`,
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>n</Text>
            </View>
            <Text style={styles.brandName}>nexo</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notificações"
              onPress={() => showFeature('Notificações')}
              style={styles.notificationButton}
            >
              <Text style={styles.notificationIcon}>🔔</Text>
              <View style={styles.notificationDot} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Abrir perfil"
              onPress={() => selectTab('Perfil')}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {customerName.charAt(0).toUpperCase()}
              </Text>
            </Pressable>
          </View>
        </View>

        {activeTab === 'Cartões' ? (
          <View style={styles.cardsPage}>
            <View style={styles.greeting}>
              <Text style={styles.greetingText}>Seus cartões</Text>
              <Text style={styles.greetingSubtitle}>
                Gerencie seus cartões físicos e virtuais
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                cardDetailsVisible
                  ? 'Ocultar número demonstrativo do cartão'
                  : 'Mostrar número demonstrativo do cartão'
              }
              accessibilityHint="Exibe apenas dados fictícios deste protótipo"
              accessibilityState={{ selected: cardDetailsVisible }}
              onPress={() => setCardDetailsVisible((visible) => !visible)}
              style={({ pressed }) => [
                styles.bankCard,
                styles.cardsPageBankCard,
                pressed && styles.pressed,
              ]}
            >
              <CardFace
                detailsVisible={cardDetailsVisible}
                showType
              />
            </Pressable>
            <Text style={styles.cardTapHint}>
              Toque no cartão para {cardDetailsVisible ? 'ocultar' : 'ver'} os
              dados de demonstração
            </Text>

            <View style={styles.cardStatusRow}>
              <View
                style={[
                  styles.cardStatusDot,
                  cardFrozen && styles.cardStatusDotFrozen,
                ]}
              />
              <Text style={styles.cardStatusText}>
                {cardFrozen ? 'Cartão bloqueado' : 'Cartão ativo'}
              </Text>
              <Text style={styles.demoTag}>DEMONSTRAÇÃO</Text>
            </View>

            <View style={[styles.cardSummary, styles.surfaceShadow]}>
              <View style={styles.cardSummaryItem}>
                <Text style={styles.cardSummaryLabel}>Fatura atual</Text>
                <Text style={styles.cardSummaryValue}>R$ 1.248,60</Text>
                <Text style={styles.cardSummaryCaption}>Vence dia 15</Text>
              </View>
              <View style={styles.cardSummaryDivider} />
              <View style={styles.cardSummaryItem}>
                <Text style={styles.cardSummaryLabel}>Limite disponível</Text>
                <Text style={styles.cardSummaryValue}>R$ 3.750,00</Text>
                <Text style={styles.cardSummaryCaption}>de R$ 5.000,00</Text>
              </View>
            </View>

            <Text style={styles.manageCardsTitle}>Gerenciar cartão</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                cardFrozen
                  ? 'Desbloquear cartão demonstrativo'
                  : 'Bloquear cartão demonstrativo'
              }
              accessibilityHint="Altera apenas o estado visual desta demonstração"
              accessibilityState={{ selected: cardFrozen }}
              onPress={toggleCardFrozen}
              style={({ pressed }) => [
                styles.cardAction,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.cardActionIcon}>
                <Text style={styles.cardActionIconText}>
                  {cardFrozen ? '✓' : '⊘'}
                </Text>
              </View>
              <View style={styles.cardActionCopy}>
                <Text style={styles.cardActionTitle}>
                  {cardFrozen ? 'Desbloquear cartão' : 'Bloquear cartão'}
                </Text>
                <Text style={styles.cardActionSubtitle}>
                  {cardFrozen
                    ? 'Reativar cartão na demonstração'
                    : 'Suspender o uso temporariamente'}
                </Text>
              </View>
              <Text style={styles.cardActionArrow}>›</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => showFeature('Cartão virtual')}
              style={({ pressed }) => [
                styles.cardAction,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.cardActionIcon}>
                <Text style={styles.cardActionIconText}>▣</Text>
              </View>
              <View style={styles.cardActionCopy}>
                <Text style={styles.cardActionTitle}>Cartão virtual</Text>
                <Text style={styles.cardActionSubtitle}>
                  Compras online com mais segurança
                </Text>
              </View>
              <Text style={styles.cardActionArrow}>›</Text>
            </Pressable>

            <DemoNotice
              message={message}
              onDismiss={() => setMessage('')}
            />

            <Text style={styles.disclaimer}>
              Dados fictícios · Esta demonstração não realiza operações
            </Text>
          </View>
        ) : activeTab === 'Investir' ? (
          <InvestmentsScreen
            message={message}
            onDismiss={() => setMessage('')}
            onFeature={showFeature}
          />
        ) : activeTab === 'Perfil' ? (
          <ProfileScreen
            message={message}
            onDismiss={() => setMessage('')}
            onFeature={showFeature}
          />
        ) : (
          <>
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Olá, {customerName} 👋</Text>
          <Text style={styles.greetingSubtitle}>
            Aqui está o resumo da sua conta
          </Text>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.cardDecorationOne} />
          <View style={styles.cardDecorationTwo} />
          <View style={styles.balanceTopRow}>
            <Text style={styles.balanceLabel}>Saldo disponível</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                balanceVisible ? 'Ocultar saldo' : 'Mostrar saldo'
              }
              onPress={() => setBalanceVisible(!balanceVisible)}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeIcon}>{balanceVisible ? '◉' : '◎'}</Text>
            </Pressable>
          </View>
          <Text style={styles.balanceAmount}>
            {balanceVisible ? 'R$ 8.425,90' : 'R$ ••••••'}
          </Text>
          <View style={styles.balanceFooter}>
            <View>
              <Text style={styles.accountLabel}>Agência</Text>
              <Text style={styles.accountValue}>0001</Text>
            </View>
            <View>
              <Text style={styles.accountLabel}>Conta</Text>
              <Text style={styles.accountValue}>12345-6</Text>
            </View>
            <View style={styles.balanceTrend}>
              <Text style={styles.trendText}>↗ 12,8%</Text>
              <Text style={styles.trendCaption}>este mês</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Acesso rápido</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => showFeature('Todos os serviços')}
          >
            <Text style={styles.linkText}>Ver todos</Text>
          </Pressable>
        </View>
        <View style={styles.shortcutRow}>
          {shortcuts.map((shortcut) => (
            <Pressable
              accessibilityRole="button"
              key={shortcut.label}
              onPress={() => showFeature(shortcut.label)}
              style={({ pressed }) => [
                styles.shortcut,
                pressed && styles.pressed,
              ]}
            >
              <View
                style={[
                  styles.shortcutIcon,
                  { backgroundColor: shortcut.color },
                ]}
              >
                <Text style={styles.shortcutIconText}>{shortcut.icon}</Text>
              </View>
              <Text style={styles.shortcutLabel}>{shortcut.label}</Text>
            </Pressable>
          ))}
        </View>

        <DemoNotice
          message={message}
          onDismiss={() => setMessage('')}
        />

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Meu cartão</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => selectTab('Cartões')}
          >
            <Text style={styles.linkText}>Gerenciar</Text>
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver detalhes do cartão"
          onPress={() => showFeature('Detalhes do cartão')}
          style={({ pressed }) => [
            styles.bankCard,
            pressed && styles.pressed,
          ]}
        >
          <CardFace />
        </Pressable>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Movimentações</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => showFeature('Extrato completo')}
          >
            <Text style={styles.linkText}>Ver extrato</Text>
          </Pressable>
        </View>
        <View style={[styles.transactionList, styles.surfaceShadow]}>
          {transactions.map((transaction, index) => (
            <View
              key={transaction.id}
              style={[
                styles.transaction,
                index === transactions.length - 1 && styles.lastTransaction,
              ]}
            >
              <View
                style={[
                  styles.transactionIcon,
                  { backgroundColor: transaction.color },
                ]}
              >
                <Text style={styles.transactionIconText}>
                  {transaction.icon}
                </Text>
              </View>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>{transaction.title}</Text>
                <Text style={styles.transactionCategory}>
                  {transaction.category}
                </Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  transaction.incoming && styles.incomingAmount,
                ]}
              >
                {transaction.amount}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.disclaimer}>
          Protótipo demonstrativo · Não realiza operações financeiras
        </Text>
          </>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const selected = activeTab === tab.label;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected }}
              key={tab.label}
              onPress={() => selectTab(tab.label)}
              style={[
                styles.navItem,
                selected && styles.navItemSelected,
              ]}
            >
              <View
                style={[
                  styles.navIconContainer,
                  selected && styles.navIconContainerSelected,
                ]}
              >
                <Text
                  style={[
                    styles.navIcon,
                    selected && styles.navItemActive,
                  ]}
                >
                  {tab.icon}
                </Text>
              </View>
              <Text
                style={[
                  styles.navLabel,
                  selected && styles.navItemActive,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F7FB',
  },
  scrollContent: {
    width: '100%',
    maxWidth: 540,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },
  surfaceShadow: {
    shadowColor: '#281A20',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 35,
    height: 35,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D62839',
  },
  brandMarkText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 28,
  },
  brandName: {
    color: '#17182A',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationIcon: {
    color: '#25263A',
    fontSize: 21,
    transform: [{ rotate: '180deg' }],
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#F26D6D',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCE8EA',
  },
  avatarText: {
    color: '#D62839',
    fontSize: 16,
    fontWeight: '800',
  },
  greeting: {
    marginBottom: 18,
  },
  greetingText: {
    color: '#18192B',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  greetingSubtitle: {
    color: '#888A9B',
    fontSize: 13,
    marginTop: 5,
  },
  balanceCard: {
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#3A1720',
    borderRadius: 23,
    padding: 21,
    marginBottom: 26,
    shadowColor: '#3A1720',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 5,
  },
  cardDecorationOne: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 90,
    right: -60,
    top: -90,
    backgroundColor: 'rgba(240, 76, 91, 0.2)',
  },
  cardDecorationTwo: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 80,
    right: 28,
    bottom: -120,
    backgroundColor: 'rgba(240, 76, 91, 0.14)',
  },
  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    color: '#E6C6CA',
    fontSize: 13,
  },
  eyeButton: {
    width: 34,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyeIcon: {
    color: '#F8E8EA',
    fontSize: 19,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.2,
    marginTop: 7,
    marginBottom: 20,
  },
  balanceFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
    paddingTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
  },
  accountLabel: {
    color: '#D0B8BC',
    fontSize: 10,
    marginBottom: 4,
  },
  accountValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  balanceTrend: {
    marginLeft: 'auto',
    alignItems: 'flex-end',
  },
  trendText: {
    color: '#8EE0B3',
    fontSize: 12,
    fontWeight: '700',
  },
  trendCaption: {
    color: '#D0B8BC',
    fontSize: 10,
    marginTop: 3,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#202136',
    fontSize: 17,
    fontWeight: '800',
  },
  linkText: {
    color: '#D62839',
    fontSize: 12,
    fontWeight: '700',
  },
  shortcutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 23,
  },
  shortcut: {
    width: '23%',
    alignItems: 'center',
  },
  shortcutIcon: {
    width: 57,
    height: 57,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  shortcutIconText: {
    color: '#544047',
    fontSize: 25,
    fontWeight: '600',
  },
  shortcutLabel: {
    color: '#4F5062',
    fontSize: 11,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.72,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#FCE8EA',
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginTop: -7,
    marginBottom: 22,
  },
  noticeIcon: {
    width: 19,
    height: 19,
    overflow: 'hidden',
    borderRadius: 10,
    textAlign: 'center',
    color: '#FFFFFF',
    backgroundColor: '#D62839',
    fontSize: 13,
    fontWeight: '700',
  },
  noticeText: {
    flex: 1,
    color: '#60434A',
    fontSize: 11,
    lineHeight: 16,
  },
  noticeClose: {
    color: '#706C83',
    fontSize: 20,
    lineHeight: 22,
  },
  bankCard: {
    overflow: 'hidden',
    position: 'relative',
    height: 168,
    borderRadius: 20,
    backgroundColor: '#D62839',
    padding: 19,
    marginBottom: 26,
    shadowColor: '#8E1B2A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  cardsPage: {
    paddingBottom: 8,
  },
  demoPage: {
    paddingBottom: 8,
  },
  investmentHero: {
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#3A1720',
    borderRadius: 22,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#3A1720',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.15,
    shadowRadius: 13,
    elevation: 4,
  },
  investmentHeroLabel: {
    color: '#E6C6CA',
    fontSize: 12,
  },
  investmentHeroAmount: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
    marginTop: 8,
  },
  investmentReturn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
  },
  investmentReturnValue: {
    color: '#8EE0B3',
    fontSize: 12,
    fontWeight: '700',
  },
  investmentReturnCaption: {
    color: '#D0B8BC',
    fontSize: 10,
  },
  investmentHeroFootnote: {
    color: '#D0B8BC',
    fontSize: 10,
    marginTop: 14,
  },
  investmentCount: {
    color: '#9697A5',
    fontSize: 10,
  },
  holdingsList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingHorizontal: 14,
  },
  holding: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },
  holdingMarker: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 17,
  },
  holdingMain: {
    flex: 1,
    paddingVertical: 13,
  },
  holdingMainBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F5',
  },
  holdingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  holdingCopy: {
    flex: 1,
    paddingRight: 8,
  },
  holdingName: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  holdingDescription: {
    color: '#9697A5',
    fontSize: 10,
  },
  holdingAmountBlock: {
    alignItems: 'flex-end',
  },
  holdingAmount: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  holdingShare: {
    color: '#9697A5',
    fontSize: 10,
  },
  holdingTrack: {
    height: 4,
    overflow: 'hidden',
    backgroundColor: '#F0F0F5',
    borderRadius: 2,
    marginTop: 10,
  },
  holdingProgress: {
    height: '100%',
    borderRadius: 2,
  },
  investmentCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D62839',
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 18,
  },
  investmentCtaText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  investmentCtaArrow: {
    color: '#FFFFFF',
    fontSize: 21,
    marginLeft: 8,
    marginTop: -2,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 23,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCE8EA',
    marginRight: 12,
  },
  profileAvatarText: {
    color: '#D62839',
    fontSize: 20,
    fontWeight: '800',
  },
  profileIdentity: {
    flex: 1,
  },
  profileName: {
    color: '#202136',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  profileAccountType: {
    color: '#888A9B',
    fontSize: 10,
  },
  profileBadge: {
    color: '#D62839',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  profileDivider: {
    width: '100%',
    height: 1,
    backgroundColor: '#F0F0F5',
    marginVertical: 12,
  },
  profileAccountsRow: {
    flexDirection: 'row',
  },
  profileAccountDetails: {
    flex: 1,
  },
  profileDetailLabel: {
    color: '#9697A5',
    fontSize: 9,
    letterSpacing: 0.7,
    marginBottom: 5,
  },
  profileDetailValue: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
  },
  profileSectionTitle: {
    color: '#202136',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 13,
  },
  profileMenu: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingHorizontal: 13,
    marginBottom: 17,
  },
  profileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 67,
  },
  profileMenuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F5',
  },
  profileMenuIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCE8EA',
    marginRight: 10,
  },
  profileMenuIconText: {
    color: '#D62839',
    fontSize: 18,
    fontWeight: '700',
  },
  profileMenuCopy: {
    flex: 1,
  },
  profileMenuTitle: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  profileMenuSubtitle: {
    color: '#9697A5',
    fontSize: 10,
  },
  cardsPageBankCard: {
    height: 194,
    marginBottom: 5,
  },
  bankCardGlow: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 110,
    right: -35,
    top: -95,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  bankCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bankCardBrand: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
  },
  cardContactless: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 20,
    transform: [{ rotate: '90deg' }],
  },
  cardNumber: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginTop: 24,
  },
  cardType: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginTop: 18,
  },
  bankCardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 14,
  },
  cardCaption: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 9,
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardHolder: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  cardNetwork: {
    color: '#FFFFFF',
    fontSize: 18,
    fontStyle: 'italic',
    fontWeight: '900',
  },
  cardTapHint: {
    color: '#888A9B',
    fontSize: 10,
    textAlign: 'center',
    marginBottom: 20,
  },
  cardStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },
  cardStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2DA66A',
    marginRight: 7,
  },
  cardStatusDotFrozen: {
    backgroundColor: '#D62839',
  },
  cardStatusText: {
    color: '#4F5062',
    fontSize: 11,
    fontWeight: '700',
  },
  demoTag: {
    color: '#D62839',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginLeft: 'auto',
  },
  cardSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    paddingVertical: 16,
    paddingHorizontal: 15,
  },
  cardSummaryItem: {
    flex: 1,
  },
  cardSummaryDivider: {
    width: 1,
    height: 42,
    backgroundColor: '#EFEFF4',
    marginHorizontal: 12,
  },
  cardSummaryLabel: {
    color: '#888A9B',
    fontSize: 10,
    marginBottom: 7,
  },
  cardSummaryValue: {
    color: '#202136',
    fontSize: 14,
    fontWeight: '800',
  },
  cardSummaryCaption: {
    color: '#A0A1AE',
    fontSize: 9,
    marginTop: 5,
  },
  manageCardsTitle: {
    color: '#202136',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 24,
    marginBottom: 12,
  },
  cardAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 12,
    marginBottom: 9,
  },
  cardActionIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#FCE8EA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  cardActionIconText: {
    color: '#D62839',
    fontSize: 19,
    fontWeight: '700',
  },
  cardActionCopy: {
    flex: 1,
  },
  cardActionTitle: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardActionSubtitle: {
    color: '#9697A5',
    fontSize: 10,
  },
  cardActionArrow: {
    color: '#A0A1AE',
    fontSize: 24,
    marginHorizontal: 4,
  },
  transactionList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 14,
  },
  transaction: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F5',
    gap: 11,
  },
  lastTransaction: {
    borderBottomWidth: 0,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionIconText: {
    color: '#544047',
    fontSize: 19,
    fontWeight: '700',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    color: '#292A3B',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 5,
  },
  transactionCategory: {
    color: '#9697A5',
    fontSize: 10,
  },
  transactionAmount: {
    color: '#292A3B',
    fontSize: 11,
    fontWeight: '700',
  },
  incomingAmount: {
    color: '#2DA66A',
  },
  disclaimer: {
    color: '#A0A1AE',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 19,
    marginBottom: 4,
  },
  bottomNav: {
    width: '100%',
    maxWidth: 540,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EFEFF4',
  },
  navItem: {
    flex: 1,
    minWidth: 64,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
    borderRadius: 14,
  },
  navItemSelected: {
    backgroundColor: '#FFF4F5',
  },
  navIconContainer: {
    width: 38,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIconContainerSelected: {
    backgroundColor: '#FCE8EA',
  },
  navIcon: {
    color: '#9B9CAB',
    fontSize: 20,
    lineHeight: 23,
  },
  navLabel: {
    color: '#9B9CAB',
    fontSize: 10,
    fontWeight: '600',
  },
  navItemActive: {
    color: '#D62839',
  },
});
