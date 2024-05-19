/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITitleHeaderTableRetainedIvaPdf } from './types/retainedIva.dto'

// Create Document Component
const TitleHeaderTableRetainedIvaPdf: React.FC<
  ITitleHeaderTableRetainedIvaPdf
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

export default TitleHeaderTableRetainedIvaPdf
