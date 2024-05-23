/* eslint-disable @typescript-eslint/no-explicit-any */
import { getValueDateToDisplay } from '@main/utils/time'
import { Text, View } from '@react-pdf/renderer'
import { IBodyTableIslrRetainedPdf } from './types/IslrRetainedPdf.dto'

// Create Document Component
const BodyTableIslrRetainedPdf: React.FC<IBodyTableIslrRetainedPdf> = ({
  body,
  styles,
  baseIslr,
}) => {
  return (
    <View style={styles.trBody}>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>
          {getValueDateToDisplay(body.invoice_date)}
        </Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.nro_invoice}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.nro_control}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>056</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>
          CONTRATISTAS Y SUBCONTRATISTAS POR EJECUCION DE OBRAS O POR
          PRESTACIONES DE SERVICIO EN VENEZUELA PJD
        </Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.total}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.base}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.islr_tax_percentage}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{baseIslr}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.islr_sustrahend_amount}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.islr_total}</Text>
      </View>
    </View>
  )
}

export default BodyTableIslrRetainedPdf
