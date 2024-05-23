/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITotalTdTableIvaRetainedNotePdf } from './types/retainedIvaNote.dto'

// Create Document Component
const TotalTdTableIvaRetainedNotePdf: React.FC<
  ITotalTdTableIvaRetainedNotePdf
> = ({ styles, body }) => (
  <View style={styles.trBody}>
    <View style={styles.cellColSpanTotal}>
      <Text style={styles.textCellTableTotal}>Totales</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.tax_iva}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.percentage_retained_iva}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.retained_iva}</Text>
    </View>
  </View>
)

export default TotalTdTableIvaRetainedNotePdf
