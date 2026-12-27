import base64,json
print('window.TXS='+json.dumps({n:'data:image/png;base64,'+base64.b64encode(open(f't_{n}.png','rb').read()).decode() for n in 'face blink half fur pale ear brick gravel grass wood'.split()}))
