import { Text, View } from '@react-pdf/renderer'
import { IHeaderTableIvaRetainedNotePdf } from './types/retainedIvaNote.dto'

// Create Document Component
const HeaderTableIvaRetainedNotePdf: React.FC<
  IHeaderTableIvaRetainedNotePdf
> = ({ styles }) => (
  <>
    <View style={styles.trHeader}>
      <View style={styles.cellTable}>
        <Text style={[styles.textCellTable]}>Fecha Fatura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Control Factura</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Nota Debit</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Nota Cred</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Tipo Transacc</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Nro Factura Afectada</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Total incluyendo IVA</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Compras sin IVA</Text>
      </View>
      <View style={styles.cellTable}>
        <View>
          <Text style={styles.textCellTable}>Base</Text>
        </View>
        <View>
          <Text style={styles.textCellTable}>Imponible</Text>
        </View>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Alicuota%</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>Impuesto Iva</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>%Ret</Text>
      </View>
      <View style={styles.cellTable}>
        <Text style={styles.textCellTable}>IVA Retenido</Text>
      </View>
    </View>
  </>
)

export default HeaderTableIvaRetainedNotePdf
