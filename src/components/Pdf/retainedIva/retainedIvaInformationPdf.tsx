import { Text, View, StyleSheet } from '@react-pdf/renderer'
import { IRetainedIvaInformationPdf } from './types/retainedIva.dto'
import { getCurrentDate } from '@main/utils/time'

// Create styles
const styles = StyleSheet.create({
  rowInformation: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
  },
  colInformation: {
    width: '50%',
    textAlign: 'left',
  },
  titleInformation: {
    fontSize: 8,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  contentInformation: {
    fontSize: 8,
  },
  contentInformationPeriod: {
    fontSize: 8,
    marginRight: 30,
  },
  isPeriodContainer: {
    flexDirection: 'row',
    width: '100%',
  },
})

// Create Document Component
const RetainedIvaInformationPdf: React.FC<IRetainedIvaInformationPdf> = ({
  firstContent,
  firstTitle,
  secondTitle,
  secontContent,
  isPeriodoFiscal,
  companySelector,
}) => {
  const renderPeriodFiscal = () => {
    if (isPeriodoFiscal) {
      const currentMont = (getCurrentDate().getMonth() + 1)
        .toString()
        .padStart(2, '0')
      const period = companySelector.currentCompany.period
      return (
        <View style={styles.isPeriodContainer}>
          <Text style={styles.contentInformationPeriod}>Año: {period}</Text>
          <Text style={styles.contentInformation}>Mes: {currentMont}</Text>
        </View>
      )
    }

    return (
      <View>
        <Text style={styles.contentInformation}>{firstContent}</Text>
      </View>
    )
  }
  return (
    <View style={styles.rowInformation}>
      <View style={styles.colInformation}>
        <View>
          <Text style={styles.titleInformation}>{firstTitle}</Text>
        </View>
        {renderPeriodFiscal()}
      </View>
      <View style={styles.colInformation}>
        <View>
          <Text style={styles.titleInformation}>{secondTitle}</Text>
        </View>
        <View>
          <Text style={styles.contentInformation}>{secontContent}</Text>
        </View>
      </View>
    </View>
  )
}

export default RetainedIvaInformationPdf
