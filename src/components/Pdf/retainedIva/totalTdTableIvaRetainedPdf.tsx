/* eslint-disable @typescript-eslint/no-explicit-any */
import { Text, View } from '@react-pdf/renderer'
import { ITotalTdTableIvaRetainedPdf } from './types/retainedIva.dto'

// Create Document Component
const TotalTdTableIvaRetainedPdf: React.FC<ITotalTdTableIvaRetainedPdf> = ({
  styles,
  body,
}) => (
  <View style={styles.trBody}>
    <View style={styles.cellColSpanTotal}>
      <Text style={styles.textCellTableTotal}>Totales</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.tax_iva}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.iva_retained_percentage}</Text>
    </View>
    <View style={styles.cellTableBody}>
      <Text style={styles.textCellTable}>{body.iva_retained_amount}</Text>
    </View>
  </View>
)

export default TotalTdTableIvaRetainedPdf
