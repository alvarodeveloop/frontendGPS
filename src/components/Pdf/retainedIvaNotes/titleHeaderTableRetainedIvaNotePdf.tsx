/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITitleHeaderTableRetainedIvaNotePdf } from './types/retainedIvaNote.dto'

// Create Document Component
const TitleHeaderTableRetainedIvaNotePdf: React.FC<
  ITitleHeaderTableRetainedIvaNotePdf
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

export default TitleHeaderTableRetainedIvaNotePdf
