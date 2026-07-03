var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Rivshar_1 = new ol.format.GeoJSON();
var features_Rivshar_1 = format_Rivshar_1.readFeatures(json_Rivshar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rivshar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rivshar_1.addFeatures(features_Rivshar_1);
var lyr_Rivshar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rivshar_1, 
                style: style_Rivshar_1,
                popuplayertitle: 'Riv shar',
                interactive: true,
                title: '<img src="styles/legend/Rivshar_1.png" /> Riv shar'
            });
var format_Limnguzicomple_2 = new ol.format.GeoJSON();
var features_Limnguzicomple_2 = format_Limnguzicomple_2.readFeatures(json_Limnguzicomple_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limnguzicomple_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limnguzicomple_2.addFeatures(features_Limnguzicomple_2);
var lyr_Limnguzicomple_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limnguzicomple_2, 
                style: style_Limnguzicomple_2,
                popuplayertitle: 'Lim nguzi comple',
                interactive: true,
                title: '<img src="styles/legend/Limnguzicomple_2.png" /> Lim nguzi comple'
            });
var format_nguzipoly_3 = new ol.format.GeoJSON();
var features_nguzipoly_3 = format_nguzipoly_3.readFeatures(json_nguzipoly_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nguzipoly_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nguzipoly_3.addFeatures(features_nguzipoly_3);
var lyr_nguzipoly_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nguzipoly_3, 
                style: style_nguzipoly_3,
                popuplayertitle: 'nguzi poly',
                interactive: true,
                title: '<img src="styles/legend/nguzipoly_3.png" /> nguzi poly'
            });
var format_cheki3pol_4 = new ol.format.GeoJSON();
var features_cheki3pol_4 = format_cheki3pol_4.readFeatures(json_cheki3pol_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cheki3pol_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cheki3pol_4.addFeatures(features_cheki3pol_4);
var lyr_cheki3pol_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cheki3pol_4, 
                style: style_cheki3pol_4,
                popuplayertitle: 'cheki 3 pol',
                interactive: true,
                title: '<img src="styles/legend/cheki3pol_4.png" /> cheki 3 pol'
            });
var format_cheki3num_5 = new ol.format.GeoJSON();
var features_cheki3num_5 = format_cheki3num_5.readFeatures(json_cheki3num_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cheki3num_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cheki3num_5.addFeatures(features_cheki3num_5);
var lyr_cheki3num_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cheki3num_5, 
                style: style_cheki3num_5,
                popuplayertitle: 'cheki 3 num',
                interactive: true,
                title: '<img src="styles/legend/cheki3num_5.png" /> cheki 3 num'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Rivshar_1.setVisible(true);lyr_Limnguzicomple_2.setVisible(true);lyr_nguzipoly_3.setVisible(true);lyr_cheki3pol_4.setVisible(true);lyr_cheki3num_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Rivshar_1,lyr_Limnguzicomple_2,lyr_nguzipoly_3,lyr_cheki3pol_4,lyr_cheki3num_5];
lyr_Rivshar_1.set('fieldAliases', {'rr': 'rr', });
lyr_Limnguzicomple_2.set('fieldAliases', {'ng': 'ng', });
lyr_nguzipoly_3.set('fieldAliases', {'ng': 'ng', });
lyr_cheki3pol_4.set('fieldAliases', {'h': 'h', });
lyr_cheki3num_5.set('fieldAliases', {'cf': 'cf', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', });
lyr_Rivshar_1.set('fieldImages', {'rr': '', });
lyr_Limnguzicomple_2.set('fieldImages', {'ng': '', });
lyr_nguzipoly_3.set('fieldImages', {'ng': '', });
lyr_cheki3pol_4.set('fieldImages', {'h': '', });
lyr_cheki3num_5.set('fieldImages', {'cf': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', });
lyr_Rivshar_1.set('fieldLabels', {'rr': 'no label', });
lyr_Limnguzicomple_2.set('fieldLabels', {'ng': 'no label', });
lyr_nguzipoly_3.set('fieldLabels', {'ng': 'no label', });
lyr_cheki3pol_4.set('fieldLabels', {'h': 'no label', });
lyr_cheki3num_5.set('fieldLabels', {'cf': 'no label', });
lyr_cheki3num_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});