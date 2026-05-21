var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_WilayahAdministrasi_1 = new ol.format.GeoJSON();
var features_WilayahAdministrasi_1 = format_WilayahAdministrasi_1.readFeatures(json_WilayahAdministrasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahAdministrasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahAdministrasi_1.addFeatures(features_WilayahAdministrasi_1);
var lyr_WilayahAdministrasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahAdministrasi_1, 
                style: style_WilayahAdministrasi_1,
                popuplayertitle: 'Wilayah Administrasi',
                interactive: true,
    title: 'Wilayah Administrasi<br />\
    <img src="styles/legend/WilayahAdministrasi_1_0.png" /> Embong Kaliasin<br />\
    <img src="styles/legend/WilayahAdministrasi_1_1.png" /> Genteng<br />\
    <img src="styles/legend/WilayahAdministrasi_1_2.png" /> Kapasari<br />\
    <img src="styles/legend/WilayahAdministrasi_1_3.png" /> Ketabang<br />\
    <img src="styles/legend/WilayahAdministrasi_1_4.png" /> Peneleh<br />' });
var format_JangkauanHalte_2 = new ol.format.GeoJSON();
var features_JangkauanHalte_2 = format_JangkauanHalte_2.readFeatures(json_JangkauanHalte_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JangkauanHalte_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JangkauanHalte_2.addFeatures(features_JangkauanHalte_2);
var lyr_JangkauanHalte_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JangkauanHalte_2, 
                style: style_JangkauanHalte_2,
                popuplayertitle: 'Jangkauan Halte',
                interactive: false,
                title: '<img src="styles/legend/JangkauanHalte_2.png" /> Jangkauan Halte'
            });
var format_JalurTransportasi_3 = new ol.format.GeoJSON();
var features_JalurTransportasi_3 = format_JalurTransportasi_3.readFeatures(json_JalurTransportasi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurTransportasi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurTransportasi_3.addFeatures(features_JalurTransportasi_3);
var lyr_JalurTransportasi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurTransportasi_3, 
                style: style_JalurTransportasi_3,
                popuplayertitle: 'Jalur Transportasi',
                interactive: false,
                title: '<img src="styles/legend/JalurTransportasi_3.png" /> Jalur Transportasi'
            });
var format_JalurdalamAreaPelauananHalte_4 = new ol.format.GeoJSON();
var features_JalurdalamAreaPelauananHalte_4 = format_JalurdalamAreaPelauananHalte_4.readFeatures(json_JalurdalamAreaPelauananHalte_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurdalamAreaPelauananHalte_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurdalamAreaPelauananHalte_4.addFeatures(features_JalurdalamAreaPelauananHalte_4);
var lyr_JalurdalamAreaPelauananHalte_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurdalamAreaPelauananHalte_4, 
                style: style_JalurdalamAreaPelauananHalte_4,
                popuplayertitle: 'Jalur dalam Area Pelauanan Halte',
                interactive: false,
                title: '<img src="styles/legend/JalurdalamAreaPelauananHalte_4.png" /> Jalur dalam Area Pelauanan Halte'
            });
var format_Halte_5 = new ol.format.GeoJSON();
var features_Halte_5 = format_Halte_5.readFeatures(json_Halte_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_5.addFeatures(features_Halte_5);
var lyr_Halte_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_5, 
                style: style_Halte_5,
                popuplayertitle: 'Halte',
                interactive: true,
    title: 'Halte<br />\
    <img src="styles/legend/Halte_5_0.png" /> Halte Balai Kota<br />\
    <img src="styles/legend/Halte_5_1.png" /> Halte Bambu Runcing<br />\
    <img src="styles/legend/Halte_5_2.png" /> Halte Basra<br />\
    <img src="styles/legend/Halte_5_3.png" /> Halte Cak Durasim A<br />\
    <img src="styles/legend/Halte_5_4.png" /> Halte Cak Durasim B<br />\
    <img src="styles/legend/Halte_5_5.png" /> Halte Embong Kemiri<br />\
    <img src="styles/legend/Halte_5_6.png" /> Halte Embong Malang<br />\
    <img src="styles/legend/Halte_5_7.png" /> Halte Embong Malang 2<br />\
    <img src="styles/legend/Halte_5_8.png" /> Halte Embong Wungu<br />\
    <img src="styles/legend/Halte_5_9.png" /> Halte Genteng Kali A<br />\
    <img src="styles/legend/Halte_5_10.png" /> Halte Genteng Kali B<br />\
    <img src="styles/legend/Halte_5_11.png" /> Halte Gondosuli<br />\
    <img src="styles/legend/Halte_5_12.png" /> Halte Grand City<br />\
    <img src="styles/legend/Halte_5_13.png" /> Halte Gubernur Suryo<br />\
    <img src="styles/legend/Halte_5_14.png" /> Halte Jaksa Agung Suprapto<br />\
    <img src="styles/legend/Halte_5_15.png" /> Halte Jimerto<br />\
    <img src="styles/legend/Halte_5_16.png" /> Halte Kaliasin<br />\
    <img src="styles/legend/Halte_5_17.png" /> Halte Kantor Dinas Pendidikan<br />\
    <img src="styles/legend/Halte_5_18.png" /> Halte Kayoon 1A<br />\
    <img src="styles/legend/Halte_5_19.png" /> Halte Kayoon 1B<br />\
    <img src="styles/legend/Halte_5_20.png" /> Halte Kayoon 2A<br />\
    <img src="styles/legend/Halte_5_21.png" /> Halte Kayoon 2B<br />\
    <img src="styles/legend/Halte_5_22.png" /> Halte Ketabang Ngemplak<br />\
    <img src="styles/legend/Halte_5_23.png" /> Halte MMPA SIOLA A<br />\
    <img src="styles/legend/Halte_5_24.png" /> Halte Monkasel<br />\
    <img src="styles/legend/Halte_5_25.png" /> Halte Monumen Sudirman<br />\
    <img src="styles/legend/Halte_5_26.png" /> Halte MPP SIOLA B<br />\
    <img src="styles/legend/Halte_5_27.png" /> Halte Ngemplak<br />\
    <img src="styles/legend/Halte_5_28.png" /> Halte Pangsud<br />\
    <img src="styles/legend/Halte_5_29.png" /> Halte Pemuda<br />\
    <img src="styles/legend/Halte_5_30.png" /> Halte PMI<br />\
    <img src="styles/legend/Halte_5_31.png" /> Halte Simpang Dukuh<br />\
    <img src="styles/legend/Halte_5_32.png" /> Halte Sindoro<br />\
    <img src="styles/legend/Halte_5_33.png" /> Halte SIOLA<br />\
    <img src="styles/legend/Halte_5_34.png" /> Halte Slamet<br />\
    <img src="styles/legend/Halte_5_35.png" /> Halte SMPN 3<br />\
    <img src="styles/legend/Halte_5_36.png" /> Halte Sono Kembang<br />\
    <img src="styles/legend/Halte_5_37.png" /> Halte Sono Kembang 2<br />\
    <img src="styles/legend/Halte_5_38.png" /> Halte Taman Apsari<br />\
    <img src="styles/legend/Halte_5_39.png" /> Halte Taman Prestasi<br />\
    <img src="styles/legend/Halte_5_40.png" /> Halte Tunjungan<br />\
    <img src="styles/legend/Halte_5_41.png" /> Halte Urip Sumoharjo 1<br />\
    <img src="styles/legend/Halte_5_42.png" /> Halte Wuni<br />\
    <img src="styles/legend/Halte_5_43.png" /> Halte Yos Sudarso<br />' });

lyr_Positron_0.setVisible(true);lyr_WilayahAdministrasi_1.setVisible(true);lyr_JangkauanHalte_2.setVisible(true);lyr_JalurTransportasi_3.setVisible(true);lyr_JalurdalamAreaPelauananHalte_4.setVisible(true);lyr_Halte_5.setVisible(true);
var layersList = [lyr_Positron_0,lyr_WilayahAdministrasi_1,lyr_JangkauanHalte_2,lyr_JalurTransportasi_3,lyr_JalurdalamAreaPelauananHalte_4,lyr_Halte_5];
lyr_WilayahAdministrasi_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'L Keluraha': 'L Keluraha', 'LUAS TOT O': 'LUAS TOT O', });
lyr_JangkauanHalte_2.set('fieldAliases', {'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'L Keluraha': 'L Keluraha', 'Persentase': 'Persentase', 'Persenta_1': 'Persenta_1', 'Luas Jangk': 'Luas Jangk', });
lyr_JalurTransportasi_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_JalurdalamAreaPelauananHalte_4.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', });
lyr_Halte_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Informasi Halte__RUTE': 'Informasi Halte__RUTE', 'Informasi Halte__Destinasi': 'Informasi Halte__Destinasi', });
lyr_WilayahAdministrasi_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'L Keluraha': 'TextEdit', 'LUAS TOT O': '', });
lyr_JangkauanHalte_2.set('fieldImages', {'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'L Keluraha': 'TextEdit', 'Persentase': 'TextEdit', 'Persenta_1': 'TextEdit', 'Luas Jangk': 'TextEdit', });
lyr_JalurTransportasi_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'width': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'railway': 'TextEdit', 'layer': 'TextEdit', 'oneway': 'TextEdit', 'name': 'TextEdit', 'smoothness': 'TextEdit', });
lyr_JalurdalamAreaPelauananHalte_4.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_Halte_5.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Informasi Halte__RUTE': 'TextEdit', 'Informasi Halte__Destinasi': 'TextEdit', });
lyr_WilayahAdministrasi_1.set('fieldLabels', {'full_id': 'hidden field', 'Kecamatan': 'hidden field', 'Kelurahan': 'header label - visible with data', 'L Keluraha': 'hidden field', 'LUAS TOT O': 'hidden field', });
lyr_JangkauanHalte_2.set('fieldLabels', {'Kecamatan': 'no label', 'Kelurahan': 'no label', 'L Keluraha': 'no label', 'Persentase': 'no label', 'Persenta_1': 'no label', 'Luas Jangk': 'no label', });
lyr_JalurTransportasi_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_JalurdalamAreaPelauananHalte_4.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_Halte_5.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'hidden field', 'Sumber': 'hidden field', 'Informasi Halte__RUTE': 'inline label - always visible', 'Informasi Halte__Destinasi': 'inline label - always visible', });
lyr_Halte_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});