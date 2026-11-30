jQuery(function(){
	( function( blocks, element ) {
		var el 					= element.createElement,
			InspectorControls  	= ('blockEditor' in wp) ? wp.blockEditor.InspectorControls : wp.editor.InspectorControls;

		/* Plugin Category */
		blocks.getCategories().push({slug: 'cpis', title: 'Images Store'});

		/* ICONS */
		const iconCPIS = el('img', { width: 20, height: 20, src:  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQiIHZpZXdCb3g9IjAgMCA0OCA0OCI+PGcgaWQ9IlNWR1JlcG9faWNvbkNhcnJpZXIiPjxwYXRoIGQ9Ik0wIDBoNDYuNzQ5djQ4SDB6IiBzdHlsZT0iZmlsbDojMDA4MWQ3IiB0cmFuc2Zvcm09InNjYWxlKDEuMDI2NzYgMSkiLz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjg3ODUgMCAwIDEuNzI5MDYgMS40NTggMy4yNTEpIj48cGF0aCBpZD0iU1ZHUmVwb19pY29uQ2FycmllcjEiIGQ9Im0yMSA1LTIgN0g3LjM3N00yMCAxNkg4TDYgM0gzbTguNSA0IDIgMm0wIDAgMi0ybS0yIDJWM005IDIwYTEgMSAwIDEgMS0yIDAgMSAxIDAgMCAxIDIgMG0xMSAwYTEgMSAwIDEgMS0yIDAgMSAxIDAgMCAxIDIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MnB4Ii8+PC9nPjwvZz48L3N2Zz4=" } );

		const iconCPISP = el('img', { width: 20, height: 20, src:  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQiIHZpZXdCb3g9IjAgMCA0OCA0OCI+PGcgaWQ9IlNWR1JlcG9faWNvbkNhcnJpZXIiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yNDYuMzggLTIxMC40MzQpIj48cGF0aCBkPSJNMCAwaDQ2Ljc0OXY0OEgweiIgc3R5bGU9ImZpbGw6IzAwODFkNyIgdHJhbnNmb3JtPSJtYXRyaXgoMS4wMjY3NiAwIDAgMSAyNDYuMzggMjEwLjQzNCkiLz48ZyBpZD0iU1ZHUmVwb19pY29uQ2FycmllcjEiIHRyYW5zZm9ybT0ibWF0cml4KDEuODc4NSAwIDAgMS43MjkwNiAyNDYuNTgyIDIxMy42ODUpIj48ZyBpZD0iQ29tcGxldGUiIHRyYW5zZm9ybT0ibWF0cml4KDEuMDIxNyAwIDAgMS4wNDY3IC40MDggLS41NikiPjxnIGlkPSJkb3dubG9hZCI+PHBhdGggZD0iTTMgMTIuM3Y3YzAgMS4wOTcuOTAzIDIgMiAyaDE0YzEuMDk3IDAgMi0uOTAzIDItMnYtNyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MnB4Ii8+PHBhdGggaWQ9IlJpZ2h0LTIiIGQ9Im03LjkgMTIuMyA0LjEgNCA0LjEtNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MnB4Ii8+PHBhdGggZD0iTTEyIDIuN3YxMS41IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoycHgiLz48L2c+PC9nPjwvZz48L2c+PC9zdmc+" } );

		/* Images Store Shortcode */
		blocks.registerBlockType( 'cpis/images-store', {
			title: 'Images Store',
			icon: iconCPIS,
			category: 'cpis',
			supports: {
				customClassName	: false,
				className		: false,
				html 			: false
			},
			attributes: {
				shortcode : {
					type 		: 'string',
					selector	: 'input',
					source 		: 'attribute',
					attribute	: 'value',
					default		: '[codepeople-image-store]'
				}
			},

			edit: function( props ) {
				return [
						el(
							'input',
							{
								key  : 'cpis_store',
								type : 'text',
								style:{width:'100%'},
								value: props.attributes.shortcode,
								onChange: function(evt){ props.setAttributes({shortcode: evt.target.value}); evt.preventDefault();}
							}
						),
						el(
							'div', {className: 'cpis-iframe-container', key: 'cpis_iframe_container', style:{position:'relative'}},
							el('div', {className: 'cpis-iframe-overlay', key: 'cpis_iframe_overlay', style:{position:'absolute',top:0,right:0,bottom:0,left:0}}),
							el('iframe',
								{
									key: 'cpis_store_iframe',
									src: cpis_settings.url+encodeURIComponent(props.attributes.shortcode),
									height: 0,
									width: 500,
									scrolling: 'no'
								}
							)
						),
						el(
							InspectorControls,
							{
								key: 'cpis_store_inspector'
							},
                            el(
                                'div',
                                {
                                    key: 'cp_inspector_container',
                                    style:{paddingLeft:'20px',paddingRight:'20px'}
                                },
                                [el('h2',{key: 'cpis_store_help_title'}, cpis_settings['store-description']['title'])].concat(
                                    Object.keys(cpis_settings['store-description']['attrs']).map(function(v, i) {
                                        return el(
                                            'p',
                                            {
                                                key: 'cpis_store_help_'+i
                                            },
                                            [
                                                el('b', {key: 'cpis_store_help_'+i+'_attr'}, v+': '),
                                                el('span', {key: 'cpis_store_help_'+i+'_desc'}, cpis_settings['store-description']['attrs'][v]),
                                            ]
                                        );
                                    })
                                )
                            )
						)
					];
			},

			save: function( props ) {
				return props.attributes.shortcode;
			}
		});

		/* Image Store Product Shortcode */
		blocks.registerBlockType( 'cpis/image-store-product', {
			title: 'Product',
			icon: iconCPISP,
			category: 'cpis',
			supports: {
				customClassName	: false,
				className		: false,
				html 			: false
			},
			attributes: {
				id: {
					type	: 'int'
				},
				layout: {
					type	: 'string',
					default	: 'single'
				}
			},

			edit: function( props ) {
				var focus = props.isSelected;

				return [
					!!focus &&
					el(
						InspectorControls,
						{key : 'cpisp-blocks-properties'},
                        el(
                            'div',
                            {
                                key: 'cp_inspector_container',
                                style:{paddingLeft:'20px',paddingRight:'20px'}
                            },
                            [
                                el(
                                    'p',
                                    {key : 'cpisp-id-label'},
                                    'Enter the Image ID'
                                ),
                                el(
                                    'input',
                                    {
                                        key  	: 'cpisp-id',
                                        type 	: 'text',
                                        value 	: props.attributes.id || '',
                                        style 	: {width : '100%'},
                                        onChange : function(evt){
                                            props.setAttributes({id : evt.target.value});
                                            evt.preventDefault();
                                        }
                                    }
                                ),
                                el(
                                    'p',
                                    {key : 'cpisp-layout-label'},
                                    'Select the Layout'
                                ),
                                el(
                                    'select',
                                    {
                                        key : 'cpisp-layout',
                                        onChange : function(evt){
                                            var layout = evt.target.querySelector('option:checked').value;
                                            props.setAttributes({layout : layout});
                                            evt.preventDefault();
                                        },
                                        value : props.attributes.layout
                                    },
                                    [
                                        el( 'option', { key : 'cpisp-layout-single', value : 'single'}, 'Single' ),
                                        el( 'option', { key : 'cpisp-layout-multiple', value : 'multiple'}, 'Multiple' )
                                    ]
                                )
                            ]
                        )
					),
					el(
						'input',
						{
							key 	: 'cpisp-shortcode-input',
							type 	: 'text',
							style	: {width: '100%'},
							value 	: (new wp.shortcode(
										{
											tag : 'codepeople-image-store-product',
											attrs : {id : props.attributes.id || '', layout : props.attributes.layout || 'single'},
											type  : 'single'
										}
									)).string(),
							onChange: function(evt){
									var sc = wp.shortcode.next('codepeople-image-store-product', evt.target.value);
									if(sc)
									{
										var id = sc.shortcode.attrs.named[ 'id' ] || '',
											layout = sc.shortcode.attrs.named[ 'layout' ] || 'single';
										props.setAttributes({
											id : id,
											layout : layout
										});
									}
								}
						}
					),
					el(
						'div', {className: 'cpis-iframe-container', key: 'cpis_iframe_container', style:{position:'relative'}},
						el('div', {className: 'cpis-iframe-overlay', key: 'cpis_iframe_overlay', style:{position:'absolute',top:0,right:0,bottom:0,left:0}}),
						el('iframe',
							{
								key: 'cpis_store_iframe',
								src: cpis_settings.url+encodeURIComponent(
									(new wp.shortcode(
										{
											tag : 'codepeople-image-store-product',
											attrs : {id : props.attributes.id || '', layout : props.attributes.layout || 'single'},
											type  : 'single'
										}
									)).string()
								),
								height: 0,
								width: 500,
								scrolling: 'no'
							}
						)
					)
				];
			},

			save: function( props ) {
				return (new wp.shortcode(
							{
								tag : 'codepeople-image-store-product',
								attrs : {id : props.attributes.id || '', layout : props.attributes.layout || 'single'},
								type  : 'single'
							}
						)).string()
			}
		});
	} )(
		window.wp.blocks,
		window.wp.element
	);
});