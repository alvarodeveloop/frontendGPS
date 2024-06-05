/* eslint-disable @typescript-eslint/no-explicit-any */
import { getValueDateToDisplay } from '@main/utils/time'
import { Text, View } from '@react-pdf/renderer'
import { IBodyTableIvaRetainedPdf } from './types/retainedIva.dto'

// Create Document Component
const BodyTableIvaRetainedPdf: React.FC<IBodyTableIvaRetainedPdf> = ({
  body,
  styles,
  isReportZ,
}) => {
  /**
   * Funcion para desplegar el numero de factura en la tabla
   * @returns { string }
   */
  const displayNroInvoice = () => {
    if (isReportZ) {
      return 'ReporteZ'
    }

    return body.nro_invoice
  }

  return (
    <View style={styles.trBody}>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>
          {getValueDateToDisplay(body.invoice_date)}
        </Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{displayNroInvoice()}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.nro_control}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}></Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}></Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.type_transaction}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}></Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.total}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.excempt_amount}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.base}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.alicuota}</Text>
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
}

export default BodyTableIvaRetainedPdf
