/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITitleHeaderTableIslrRetainedPdf } from './types/IslrRetainedPdf.dto'

// Create Document Component
const TitleHeaderTableIslrRetainedPdf: React.FC<
  ITitleHeaderTableIslrRetainedPdf
> = ({ styles }) => (
  <View style={styles.trHeader}>
    <View style={styles.tdColspanTableTitle}></View>
    <View style={styles.tdColspanTableTitleFill}>
      <Text style={styles.textTdTableTitle}>
        COMPRAS INTERNAS O IMPORTACIONES
      </Text>
    </View>
  </View>
)

export default TitleHeaderTableIslrRetainedPdf
