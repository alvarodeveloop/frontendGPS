/* eslint-disable @typescript-eslint/no-explicit-any */
import { getValueDateToDisplay } from '@main/utils/time'
import { Text, View } from '@react-pdf/renderer'
import { IBodyTableIvaRetainedNotePdf } from './types/retainedIvaNote.dto'

// Create Document Component
const BodyTableIvaRetainedNotePdf: React.FC<IBodyTableIvaRetainedNotePdf> = ({
  body,
  styles,
}) => {
  /**
   * Funcion para renderizar el numero de nota de debito o credito
   * @param { boolean } isCredit
   * @returns { string }
   */
  const renderNumNote = (isCredit: boolean): string => {
    if (
      (body.typeInvoice === 0 && isCredit) ||
      (body.typeInvoice === 1 && !isCredit)
    ) {
      return body.credit_note
    }
    return ''
  }

  return (
    <View style={styles.trBody}>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>
          {getValueDateToDisplay(body.invoice_date)}
        </Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}></Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.nro_control}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{renderNumNote(false)}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{renderNumNote(true)}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.type_transaction}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.nro_invoice}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.total}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.base_excenta}</Text>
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
        <Text style={styles.textCellTable}>{body.percentage_retained_iva}</Text>
      </View>
      <View style={styles.cellTableBody}>
        <Text style={styles.textCellTable}>{body.retained_iva}</Text>
      </View>
    </View>
  )
}

export default BodyTableIvaRetainedNotePdf
