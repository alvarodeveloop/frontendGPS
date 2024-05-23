import { Text, View, StyleSheet } from '@react-pdf/renderer'
import { IIslrRetainedInformationPdf } from './types/IslrRetainedPdf.dto'

// Create styles
const styles = StyleSheet.create({
  rowInformation: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
  },
  firstRowInformation: {
    flexDirection: 'row',
    width: '100%',
  },
  colInformation: {
    width: '100%',
    textAlign: 'left',
    flexDirection: 'row',
  },
  textTitle: {
    fontSize: 9,
    fontWeight: 'bold',
    fontFamily: 'Helvetica-Bold',
    marginRight: 10,
  },
  textContent: {
    fontSize: 9,
    fontWeight: 'bold',
  },
})

// Create Document Component
const IslrRetainedInformationPdf: React.FC<IIslrRetainedInformationPdf> = ({
  firstContent,
  firstTitle,
  isFirstDiv,
}) => {
  return (
    <View
      style={isFirstDiv ? styles.firstRowInformation : styles.rowInformation}
    >
      <View style={styles.colInformation}>
        <Text style={styles.textTitle}>{firstTitle}</Text>
        <Text style={styles.textContent}>{firstContent}</Text>
      </View>
    </View>
  )
}

export default IslrRetainedInformationPdf
