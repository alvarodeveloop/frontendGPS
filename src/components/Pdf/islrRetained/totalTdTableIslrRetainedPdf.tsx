/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITotalTdTableIslrRetainedPdf } from './types/IslrRetainedPdf.dto'

// Create Document Component
const TotalTdTableIslrRetainedPdf: React.FC<ITotalTdTableIslrRetainedPdf> = ({
  styles,
  body,
  baseIslr,
}) => (
  <View style={styles.trBody}>
    <View style={styles.cellColSpanTotal}></View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}>{body.total}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}>{body.base}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}></Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}>{baseIslr}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}></Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTableTotal}>{body.islr_total}</Text>
    </View>
  </View>
)

export default TotalTdTableIslrRetainedPdf
